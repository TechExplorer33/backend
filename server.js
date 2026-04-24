import express from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();


  const app = express();

  app.use(express.json());

  
import cors from 'cors'
app.use(cors())


  const port = 3000;

app.get('/', async(req, res) => {
   const user = await prisma.user.create({
    data: {
      name: "Sahil",
      email: "Sahil@prisma.io",
      posts: {
        create: {
          title: "Hello World",
          content: "This is my first post!",
          published: true,
        },
      },
    },
    include: {
      posts: true,
    },
  });
  res.send(user);
});

app.post("/register",async(req, res)=>{
  console.log("post: register user");
  
  const{lastname,username,email,age,address,phone,gender}=req.body
  console.log("last name", lastname);
  
  // const{username,email,address,phone,lastname,age,gender}=req.body

  
  const registeruser= await prisma.user.create({
    data:{
      name:username, 
      email,
      address,
      phone,
      lastname,
      age,
      gender
    }
  })
  res.send("success")
})


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});  















              