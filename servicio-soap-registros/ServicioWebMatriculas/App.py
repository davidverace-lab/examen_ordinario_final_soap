from wsgiref.simple_server import make_server
from spyne.protocol.soap import Soap11
from spyne.application import Application
from spyne.server.wsgi import WsgiApplication
import logging

from InscripcionesService import ServicioGestionMatriculas, ServicioGestionAlumnos

logging.basicConfig(level=logging.INFO)

aplicacion_soap = Application(
    [ServicioGestionMatriculas, ServicioGestionAlumnos], 
    tns='urn:universidadvirtual.matriculas.webservice',
    in_protocol=Soap11(validator='lxml'),
    out_protocol=Soap11()
)

app_wsgi_base = WsgiApplication(aplicacion_soap)

def aplicacion_con_cors(environ, start_response):

    def custom_start_response(status, headers, exc_info=None):

        headers.append(('Access-Control-Allow-Origin', '*'))
        headers.append(('Access-Control-Allow-Methods', 'POST, GET, OPTIONS'))
        headers.append(('Access-Control-Allow-Headers', 'Content-Type, SOAPAction'))
        headers.append(('Access-Control-Max-Age', '86400'))
        return start_response(status, headers, exc_info)

    if environ['REQUEST_METHOD'] == 'OPTIONS':
        custom_start_response('200 OK', [('Content-Type', 'text/plain')])
        return [b'']

    return app_wsgi_base(environ, custom_start_response)

if __name__ == '__main__':
    logging.info("=" * 60)
    logging.info(" SERVIDOR SOAP INICIADO CON CORS")
    logging.info("=" * 60)
    logging.info(" URL Base: http://127.0.0.1:8000")
    logging.info(" WSDL: http://127.0.0.1:8000/?wsdl")
    logging.info("")
    logging.info(" Servicios disponibles:")
    logging.info("   1. ServicioGestionMatriculas (Inscripciones)")
    logging.info("   2. ServicioGestionAlumnos (Alumnos - REQUERIMIENTO PROFESOR)")
    logging.info(" CORS habilitado para peticiones desde navegador")
    logging.info("=" * 60)

    servidor = make_server('0.0.0.0', 8000, aplicacion_con_cors) 
    servidor.serve_forever()