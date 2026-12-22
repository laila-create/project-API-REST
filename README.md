# project-API-REST .....

project-API-REST: Training School

A REST API built in pairs with Node.js, Express, Prisma 6 and PostgreSQL.

Installation

Requirements: Node.js, and PostgreSQL running.

Install the dependencies: npm install
Create a .env file at the root of the project:
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/ecole?schema=public"

Symbols in the password must be encoded (@ becomes %40, # becomes %23).

Apply the migrations: npx prisma migrate dev
Start the server: npm run dev, then open http://localhost:3000/

If npx prisma shows nothing, use node node_modules/prisma/build/index.js instead.

Data model
A formation (course) has many sessions.
A formateur (trainer) runs many sessions.
Students and sessions are many-to-many, through the Inscription (enrolment) junction table.
An enrolment has many evaluations (grades).
Who owns what
Resource    Owner    Endpoints
1    etudiants    Laila    GET, POST /etudiants ; GET, PATCH, DELETE /etudiants/:id
2    inscriptions    Safa    GET, POST /inscriptions ; GET, PATCH, DELETE /inscriptions/:id
3    evaluations    Laila    GET, POST /evaluations ; GET, PATCH, DELETE /evaluations/:id
4    formateurs    Laila    GET, POST /formateurs ; GET, PATCH, DELETE /formateurs/:id
5    formations    Safa    GET, POST /formations ; GET, PATCH, DELETE /formations/:id
6    sessions    Safa    GET, POST /sessions ; GET, PATCH, DELETE /sessions/:id
Filtering
GET /etudiants?nom=Ben (by last name)
GET /formations?titre=Node (by title)
Status codes
Code    Meaning
200    OK
201    Created
400    Invalid data
404    Not found
Example

POST /formations

json
{ "titre": "Node.js", "duree": 40 }