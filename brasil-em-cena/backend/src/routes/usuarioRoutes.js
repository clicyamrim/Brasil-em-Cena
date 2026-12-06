
const express = require('express');
const db = require('../database/db');
const autenticar = require('../middlewares/autenticar');

const router = express.Router();

// GET /api/usuarios/me
router.get('/me', autenticar, (req, res) => {
  const usuario = db.prepare(`
    SELECT id, nome, email, tipo
    FROM usuarios
    WHERE id = ?
  `).get(req.usuario.id);

  if (!usuario) {
    return res.status(404).json({
      erro: 'Usuário não encontrado.'
    });
  }

  res.json(usuario);
});

// PATCH /api/usuarios/me
router.patch('/me', autenticar, (req, res) => {
  const { nome } = req.body;

  if (
    typeof nome !== 'string' ||
    !nome.trim()
  ) {
    return res.status(400).json({
      erro: 'Informe um nome válido.'
    });
  }

  db.prepare(`
    UPDATE usuarios
    SET nome = ?
    WHERE id = ?
  `).run(nome.trim(), req.usuario.id);

  const usuarioAtualizado = db.prepare(`
    SELECT id, nome, email, tipo
    FROM usuarios
    WHERE id = ?
  `).get(req.usuario.id);

  res.json({
    mensagem: 'Dados atualizados com sucesso!',
    usuario: usuarioAtualizado
  });
});

module.exports = router;
