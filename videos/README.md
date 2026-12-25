# Lesson videos

One script per lesson in `lessons/`, named after the lesson id. `bio.js` and `bio2.js` hold the biology drawings (DNA, ribosome, membranes, gels, antibodies, cells, people). `tts.py` is the narration with the biology pronunciations.

The engine they run on is the shared video kit (its `GUIDE.md` explains the commands). To render: copy these files into the kit folder, then `node render.js lessons/<id>.js ../out --sheet` for a contact sheet and `bash batch.sh ../out <id> ...` for the videos.

`list.txt` holds the finished lessons and their lengths. A lesson gets its video button in the app only when it is in that list.
