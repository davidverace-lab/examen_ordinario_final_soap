from spyne.decorator import rpc
from spyne.service import ServiceBase
from spyne.model.primitive import Integer, Boolean, Unicode, Date
from spyne.model.fault import Fault
from datetime import datetime
from Models import DatosMatriculaSOAP, DatosAlumnoSOAP
from DbConfig import FabricaSesion, RegistroMatriculaBD, UsuarioBD

class ServicioGestionMatriculas(ServiceBase):

    @rpc(Integer, Integer, _returns=DatosMatriculaSOAP)
    def RegistrarNuevaMatricula(ctx, codigo_estudiante, codigo_programa):
        sesion_bd = FabricaSesion()
        try:

            registro_nuevo = RegistroMatriculaBD(
                id_usuario=codigo_estudiante,
                id_carrera=codigo_programa,
                fecha_inscripcion=datetime.now()
            )
            sesion_bd.add(registro_nuevo)
            sesion_bd.commit()

            return DatosMatriculaSOAP(
                identificador_matricula=registro_nuevo.id_inscripcion,
                codigo_estudiante=registro_nuevo.id_usuario,
                codigo_programa=registro_nuevo.id_carrera,
                timestamp_registro=registro_nuevo.fecha_inscripcion
            )
        except Exception as error:
            sesion_bd.rollback()
            raise Fault(faultcode='Server', faultstring=f"Fallo al persistir matrícula: {error}")
        finally:
            sesion_bd.close()

    @rpc(Integer, _returns=DatosMatriculaSOAP)
    def ConsultarMatriculaPorCodigo(ctx, identificador_matricula):
        sesion_bd = FabricaSesion()
        registro_encontrado = sesion_bd.query(RegistroMatriculaBD).get(identificador_matricula)
        sesion_bd.close()

        if registro_encontrado:
            return DatosMatriculaSOAP(
                identificador_matricula=registro_encontrado.id_inscripcion,
                codigo_estudiante=registro_encontrado.id_usuario,
                codigo_programa=registro_encontrado.id_carrera,
                timestamp_registro=registro_encontrado.fecha_inscripcion
            )
        else:
            raise Fault(faultcode='Client', faultstring=f"No existe matrícula con código {identificador_matricula}.")

    @rpc(Integer, Integer, Integer, _returns=DatosMatriculaSOAP)
    def ModificarDatosMatricula(ctx, identificador_matricula, nuevo_codigo_estudiante, nuevo_codigo_programa):
        sesion_bd = FabricaSesion()
        try:
            registro_existente = sesion_bd.query(RegistroMatriculaBD).get(identificador_matricula)
            if not registro_existente:
                raise Fault(faultcode='Client', faultstring=f"Matrícula {identificador_matricula} no localizada para modificación.")

            registro_existente.id_usuario = nuevo_codigo_estudiante
            registro_existente.id_carrera = nuevo_codigo_programa
            
            sesion_bd.commit()

            return DatosMatriculaSOAP(
                identificador_matricula=registro_existente.id_inscripcion,
                codigo_estudiante=registro_existente.id_usuario,
                codigo_programa=registro_existente.id_carrera,
                timestamp_registro=registro_existente.fecha_inscripcion
            )
        except Exception as error:
            sesion_bd.rollback()
            raise Fault(faultcode='Server', faultstring=f"Fallo en modificación: {error}")
        finally:
            sesion_bd.close()

    @rpc(Integer, _returns=Boolean)
    def AnularMatricula(ctx, identificador_matricula):
        sesion_bd = FabricaSesion()
        try:
            registro_objetivo = sesion_bd.query(RegistroMatriculaBD).get(identificador_matricula)
            if not registro_objetivo:
                return False 
            
            sesion_bd.delete(registro_objetivo)
            sesion_bd.commit()
            return True
        except Exception as error:
            sesion_bd.rollback()
            raise Fault(faultcode='Server', faultstring=f"Error en anulación: {error}")
        finally:
            sesion_bd.close()

class ServicioGestionAlumnos(ServiceBase):

    @rpc(Unicode, Unicode, Unicode, Date, Integer, Integer, _returns=DatosAlumnoSOAP)
    def RegistrarAlumno(ctx, nombre, apellido, email, fecha_nacimiento, id_carrera, rol_usuario):

        sesion_bd = FabricaSesion()
        try:

            existe = sesion_bd.query(UsuarioBD).filter_by(email=email).first()
            if existe:
                raise Fault(faultcode='Client', faultstring=f"Ya existe un alumno con email {email}")

            nuevo_alumno = UsuarioBD(
                nombre=nombre,
                apellido=apellido,
                email=email,
                fecha_nacimiento=fecha_nacimiento,
                id_carrera=id_carrera,
                rol_usuario=rol_usuario
            )
            sesion_bd.add(nuevo_alumno)
            sesion_bd.commit()

            return DatosAlumnoSOAP(
                id_usuario=nuevo_alumno.id_usuario,
                nombre=nuevo_alumno.nombre,
                apellido=nuevo_alumno.apellido,
                email=nuevo_alumno.email,
                fecha_nacimiento=nuevo_alumno.fecha_nacimiento,
                id_carrera=nuevo_alumno.id_carrera,
                rol_usuario=nuevo_alumno.rol_usuario
            )
        except Fault:
            sesion_bd.rollback()
            raise
        except Exception as error:
            sesion_bd.rollback()
            raise Fault(faultcode='Server', faultstring=f"Error al registrar alumno: {error}")
        finally:
            sesion_bd.close()

    @rpc(Integer, _returns=DatosAlumnoSOAP)
    def ConsultarAlumnoPorMatricula(ctx, id_usuario):

        sesion_bd = FabricaSesion()
        try:
            alumno = sesion_bd.query(UsuarioBD).get(id_usuario)
            
            if not alumno:
                raise Fault(faultcode='Client', faultstring=f"No existe alumno con matrícula {id_usuario}")
            
            return DatosAlumnoSOAP(
                id_usuario=alumno.id_usuario,
                nombre=alumno.nombre,
                apellido=alumno.apellido,
                email=alumno.email,
                fecha_nacimiento=alumno.fecha_nacimiento,
                id_carrera=alumno.id_carrera,
                rol_usuario=alumno.rol_usuario
            )
        finally:
            sesion_bd.close()

    @rpc(Integer, Unicode, Unicode, Unicode, Date, Integer, Integer, _returns=DatosAlumnoSOAP)
    def EditarAlumno(ctx, id_usuario, nombre, apellido, email, fecha_nacimiento, id_carrera, rol_usuario):

        sesion_bd = FabricaSesion()
        try:

            alumno = sesion_bd.query(UsuarioBD).get(id_usuario)
            
            if not alumno:
                raise Fault(faultcode='Client', faultstring=f"No existe alumno con matrícula {id_usuario}")

            if alumno.email != email:
                existe = sesion_bd.query(UsuarioBD).filter_by(email=email).first()
                if existe:
                    raise Fault(faultcode='Client', faultstring=f"Ya existe un alumno con email {email}")

            alumno.nombre = nombre
            alumno.apellido = apellido
            alumno.email = email
            alumno.fecha_nacimiento = fecha_nacimiento
            alumno.id_carrera = id_carrera
            alumno.rol_usuario = rol_usuario
            
            sesion_bd.commit()
            
            return DatosAlumnoSOAP(
                id_usuario=alumno.id_usuario,
                nombre=alumno.nombre,
                apellido=alumno.apellido,
                email=alumno.email,
                fecha_nacimiento=alumno.fecha_nacimiento,
                id_carrera=alumno.id_carrera,
                rol_usuario=alumno.rol_usuario
            )
        except Fault:
            sesion_bd.rollback()
            raise
        except Exception as error:
            sesion_bd.rollback()
            raise Fault(faultcode='Server', faultstring=f"Error al editar alumno: {error}")
        finally:
            sesion_bd.close()

    @rpc(Integer, _returns=Boolean)
    def EliminarAlumno(ctx, id_usuario):

        sesion_bd = FabricaSesion()
        try:
            alumno = sesion_bd.query(UsuarioBD).get(id_usuario)
            
            if not alumno:
                raise Fault(faultcode='Client', faultstring=f"No existe alumno con matrícula {id_usuario}")
            
            sesion_bd.delete(alumno)
            sesion_bd.commit()
            return True
        except Fault:
            sesion_bd.rollback()
            raise
        except Exception as error:
            sesion_bd.rollback()
            raise Fault(faultcode='Server', faultstring=f"Error al eliminar alumno: {error}")
        finally:
            sesion_bd.close()