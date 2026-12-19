<!-- MERN Stack -->

JS:- 
    All types of Data-Types with real use
    Array & Object
    Promise 
        promise ek object hota hai jo ye batata hai ki future koi kaam fullfill hoga ye reject.

    Promise ke 3 states :- 
        Pending :-  work ho raha hai 
        Fulfilled :- work complete ho gaya hai
        rejected:- Work Fail Ho gya 

    promise chainig
    Async Await
        Promise ko handle karne ka easy way 

    Ternery OP
    forEarch
    Map
    Filter & find


ReactJs:- 
    what is react? why use ?
    Components
    Props
    Hooks & States
    API 
    Libraries  (React Bootstrap)
    Frontend Design

NodeJS:- 
    What is Nodejs & why use ?
        NodeJS ek run time enviroment, jo JS code browser ke bahar kishi machine pe execute karne me help karta hai 
    Export & import
        commonJs 
            require :-  call page in another page
            module.exports :- send the functions
        Module JS
            import & export
    Modules
        built In Modules
            FS,HTTP,OS
            fs:- 
                fs.writeFileSync('fileNameWithExt','data')
                fs.writeFile('fileNameWithExt','data','callbackFun')
            HTTP:- 
                createServer
                routing
                FormData submit
                Login/Signup
                Email Send
        Custom Modules
            the modules what we create.
        External Modules
            Nodemon,Nodemailer,mongodb
    CRUD
        create
        email send


MongoDB:- 

Database :-    where we can our data

    SQL:- Structured Query Language
        RDBMS:- Relational Database Management System
                Table
                Row
                Column
    Fixed Schema
    name
    email
    phone
    ex:- mySql,orcal,MSSQL


    NOSQL :- Not Only Structured Query Language
             JSON/BSON
             Collection
             Document
             Schemaless design
             ex:- MongoDB,PostGry

             name
             email
             phone


             name
             fname
             Mname

Mongo Command:- 
    Database create/select:-
        use databseName
       ex:- use college 
    Collection/table create:-
        db.createCollection('collectionName')
        db.createCollection('students')
    Show Collection:-
        show collections
    Insert Single Data :- 
        db.collectionName.insertOne({
            name:"Ved",
            email:"v@gmail.com",
            age:22
        })
       ex:- db.students.insertOne({
            name:"Rahul",
            age:22,
            course:'MERN',
            city:'Lucknow'
        })
    Insert Multiple Data:-
        db.students.insertMany([
            {
                name:"Amit",
                age:23,
                course:'PHP',
                city:'Prayagraj'
            },
            {
                name:'Rohit',
                age:21,
                course:'Python',
                city:'delhi'
            },
            {
                name:'Priya',
                age:25,
                course:'Mern',
                city:'Kanpur'
            }
        ])
    
    Read Data 
        All Data:- 
            db.students.find()
        proper format:-
            db.students.find().pretty
        single data:-
            db.students.findOne({name:'Rahul'})
        conditions:- 
            db.students.find({age:22})
        greater Than:-
            db.students.find({age:{$gt:21}})
        less than:-
            db.students.find({age:{$lt:21}})
        greater than or Equal:-
            db.students.find({age:{$gte:21}})
        specific field:-
            db.students.find(
                {},
                {name:1,course:1,_id:0}
            )

        findById()
        findByIdAndUpdate()
        findByIdAndDelete()

    Update Command:- 
        update one:-
            db.students.updateOne(
                {name:"Rahul"},
                {
                    $set:{age:29}
                }
            )
        
        update Many:- 
            db.students.updateMany(
                {course:"MERN"},
                {
                    $set:{
                        course:"MERN Stack"
                    }
                }
            )
        
        Add new Field:
            db.students.updateOne(
                {name:"Rohit"},
                {
                    $set:{
                        fees:15000
                    }
                }
            )

            db.students.updateMany(
                {},
                {
                    $set:{
                        fees:25000
                    }
                }
            )

        Delete Commands:-
            delete one:-
                db.students.deleteOne({name:'Rahul'})
            delete Multiple:
                db.students.deleteMaany()
            delete all data:-
                db.students.drop()

operator:-
    $gt:- greater than
    $lt :- less than
    $ne:- not equal
    $and:- and condition (both true)
    $or:- or condition (single true)
    $set:- update field
    $inc:- increment value
    $unset :- remove field


Sorting :- 
    1 :- ascending
    -1:- descending  
    ex:- db.students.find().sort({age:1})

limit:- 
    db.students.find().limit(2)

skip:-
    db.students.find().skip(1)
count document:- 
    db.students.countDocuments()

collections rename:- 
    db.students.renameCollection('Std')

field Name Rename:- 
    db.students.updateMany(
        {},
        {$rename:{"name":"FullName"}}
    )


database Delete :- 
    db.dropDatabase()




ExpressJS






API :- 

http://localhost:3000  :- baseURL / API
                    /about
                    /contact
                    /endPoit / route
