# STV standalone: Subtitles and Transcripts for Video #

An Express server used to host a React app to show videos from YouTube, with the ability to show subtitles and a full transcript in the original language or another language of your choice.

The list of films available on YouTube for which SRT (subtitle) files have been found is stored in a database on the server.

Future versions may allow you to add your own subtitled films to the database.

You can see this server in action [here](https://stv.jazyx.com/).

## Frontend

The React frontend is developed separately. You can find its repo [here](https://github.com/jazyx/STV-frontend).

You can find a tutorial on how to serve a React frontend with Express [here](https://merncraft.github.io/vite-react-express/). This backend was created using the techniques described in the tutorial.