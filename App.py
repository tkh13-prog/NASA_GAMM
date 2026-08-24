from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

crossword_data = [
    {"word": "METEOROID", "clue": "Small rocky or metallic body in outer space", "row": 0, "col": 0, "dir": "across"},
    {"word": "ASTEROID", "clue": "Small rocky body orbiting the sun", "row": 2, "col": 0, "dir": "across"},
    {"word": "COMET", "clue": "Icy small Solar System body that releases gas or dust", "row": 4, "col": 0, "dir": "across"},
    {"word": "CRATER", "clue": "Bowl-shaped depression on a celestial surface", "row": 6, "col": 0, "dir": "across"},
    {"word": "ORBIT", "clue": "The path of a body around a celestial object", "row": 8, "col": 0, "dir": "across"},
    {"word": "NOVA", "clue": "A star showing sudden large increase in brightness", "row": 0, "col": 0, "dir": "down"},
    {"word": "GALAXY", "clue": "Massive system of stars, stellar remnants, and dark matter", "row": 0, "col": 2, "dir": "down"},
    {"word": "COSMOS", "clue": "The universe seen as a well-ordered whole", "row": 0, "col": 4, "dir": "down"},
]

GRID_SIZE = 10

@app.route('/')
def index():
    grid = [['' for _ in range(GRID_SIZE)] for _ in range(GRID_SIZE)]
    for entry in crossword_data:
        word = entry["word"]
        r, c = entry["row"], entry["col"]
        if entry["dir"] == "across":
            for i, letter in enumerate(word):
                grid[r][c + i] = letter
        else:
            for i, letter in enumerate(word):
                grid[r + i][c] = letter
    return render_template('index.html', grid=grid, crossword=crossword_data)

@app.route('/check-answer', methods=['POST'])
def check_answer():
    guess = request.json.get("guess", "").upper()
    for entry in crossword_data:
        if guess == entry["word"]:
            return jsonify({"correct": True, "word": guess})
    return jsonify({"correct": False})

if __name__ == '__main__':
    app.run(debug=True)
