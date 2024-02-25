const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const app = express();


app.use(cors());
app.use(express.json());


const router = express.Router();

router.post('/user', async (req, res) => {
  const { firstName, lastName, username, email, password } = req.body;
  try {
    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        username,
        email,
        password,
      },
    });
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


app.use(router);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
