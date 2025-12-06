from spyne.model.complex import ComplexModel
from spyne.model.primitive import Integer, DateTime, Unicode, Date

class DatosMatriculaSOAP(ComplexModel):
    identificador_matricula = Integer
    codigo_estudiante = Integer
    codigo_programa = Integer
    timestamp_registro = DateTime(safe=True)

class DatosAlumnoSOAP(ComplexModel):

    id_usuario = Integer  # Matrícula del alumno
    nombre = Unicode(255)
    apellido = Unicode(255)
    email = Unicode(255)
    fecha_nacimiento = Date
    id_carrera = Integer
    rol_usuario = Integer  # 1=Admin, 2=Alumno, 3=Docente