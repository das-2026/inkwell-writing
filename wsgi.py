# WSGI entry point for production servers
from api.index import app

if __name__ == '__main__':
    app.run()
