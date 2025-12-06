from sqlalchemy import create_engine, Column, Integer, DateTime, String, Date
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

CADENA_CONEXION_BD = "mysql+mysqlconnector://root:HTuqcIQiGCYScZFfwfoZoqbwMeSZGPNX@maglev.proxy.rlwy.net:14627/railway"
motor_bd = create_engine(CADENA_CONEXION_BD)
ClaseBase = declarative_base()

class RegistroMatriculaBD(ClaseBase):
    __tablename__ = 'inscripciones'
    
    id_inscripcion = Column(Integer, primary_key=True, autoincrement=True)
    id_usuario = Column(Integer, nullable=False)   # Referencia a entidad estudiantes
    id_carrera = Column(Integer, nullable=False)   # Referencia a entidad programas
    fecha_inscripcion = Column(DateTime, default=datetime.now)

class UsuarioBD(ClaseBase):

    __tablename__ = 'usuarios'
    
    id_usuario = Column(Integer, primary_key=True, autoincrement=True)
    nombre = Column(String(100), nullable=False)
    apellido = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, nullable=False)
    fecha_nacimiento = Column(Date, nullable=False)
    id_carrera = Column(Integer, nullable=True)  # Puede ser NULL
    rol_usuario = Column(Integer, nullable=False, default=2)  # 1=Admin, 2=Alumno, 3=Docente

ClaseBase.metadata.create_all(motor_bd)

FabricaSesion = sessionmaker(bind=motor_bd)