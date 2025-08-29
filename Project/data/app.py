from flask import Flask, request, jsonify
from models import db, Movie
from flask_cors import CORS, cross_origin

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///project.db'
db.init_app(app)

CORS(app, origins=["http://localhost:4200"])

@app.before_request
def create_table():
    db.create_all()



@app.route('/movies', methods=['POST'])
def add_movies():
    movie1 = request.json
    new_movie = Movie(id=movie1['id'],  name = movie1['name'], director = movie1['director'],
                    ratings = movie1['ratings'])

    db.session.add(new_movie)
    db.session.commit()
    return jsonify({'message':'Movie added'}), 201

@app.route('/movies', methods=['GET'])
def get_movies():
    movies = Movie.query.all()
    return jsonify([{'id': m.id, 'name':m.name, 'director':m.director, 'ratings':m.ratings} for m in movies ])

@app.route('/movies/<int:id>',methods=['put'])
def update_movie(id):
    movie=Movie.query.get(id)
    if not movie:
        return jsonify({'message':'Movie not found'}),404
    
    data=request.json
    movie.id=data.get('id',movie.id)
    movie.name=data.get('name',movie.name)
    movie.director = data.get('director',movie.director)
    movie.ratings= data.get('ratings',movie.ratings)
    db.session.commit()
    return jsonify ({'message':'Movie updated'})

@app.route('/movies/<int:id>',methods=['delete'])
def delete_movie(id):
    movie=Movie.query.get(id)
    if not movie:
        return jsonify({'message':'Movie not found'}),404
    
    db.session.delete(movie)
    db.session.commit()
    return jsonify({'message':'Movie deleted'})

if __name__ == '__main__':
    app.run(host='0.0.0.0',port=5200,debug=True)
    CORS(app, origins=["http://localhost:4200"])