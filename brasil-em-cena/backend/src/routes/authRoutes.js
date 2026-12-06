
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database/db');

const router = express.Router();

// POST /api/auth/cadastro
router.post('/cadastro', (req, res) => {
  const { nome, email, senha } = req.body;

  if (
    typeof nome !== 'string' ||
    typeof email !== 'string' ||
    typeof senha !== 'string' ||
    !nome.trim() ||
    !email.trim() ||
    senha.length < 8
  ) {
    return res.status(400).json({
      erro: 'Informe nome, email e senha com pelo menos 8 caracteres.'
    });
  }

  const emailNormalizado = email.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
    return res.status(400).json({
      erro: 'Informe um email válido.'
    });
  }

  try {
    const senhaHash = bcrypt.hashSync(senha, 10);

    const resultado = db.prepare(`
      INSERT INTO usuarios (nome, email, senha_hash)
      VALUES (?, ?, ?)
    `).run(nome.trim(), emailNormalizado, senhaHash);

    return res.status(201).json({
      mensagem: 'Conta criada com sucesso!',
      usuario: {
        id: Number(resultado.lastInsertRowid),
        nome: nome.trim(),
        email: emailNormalizado,
        tipo: 'usuario'
      }
    });
  } catch (erro) {
    if (erro.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({
        erro: 'Este email já está cadastrado.'
      });
    }

    console.error(erro);

    return res.status(500).json({
      erro: 'Não foi possível criar a conta.'
    });
  }
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, senha } = req.body;

  if (
    typeof email !== 'string' ||
    typeof senha !== 'string' ||
    !email.trim() ||
    !senha
  ) {
    return res.status(400).json({
      erro: 'Informe seu email e sua senha.'
    });
  }

  const usuario = db.prepare(`
    SELECT id, nome, email, senha_hash, tipo
    FROM usuarios
    WHERE email = ?
  `).get(email.trim().toLowerCase());

  if (!usuario || !bcrypt.compareSync(senha, usuario.senha_hash)) {
    return res.status(401).json({
      erro: 'Email ou senha incorretos.'
    });
  }

  const token = jwt.sign(
    {
      id: usuario.id,
      tipo: usuario.tipo
    },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );

  return res.json({
    mensagem: 'Login realizado com sucesso!',
    token,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo
    }
  });
});

module.exports = router;
