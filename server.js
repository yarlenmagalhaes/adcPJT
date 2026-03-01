require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();

// Middlewares essenciais
app.use(cors());
app.use(express.json()); // Permite que a API entenda os dados enviados no formato JSON

// Configuração de conexão com o Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// ==========================================
// ROTAS DA NOSSA API
// ==========================================

// Rota 1: Buscar todas as tarefas (GET)
app.get('/tarefas', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('tarefas')
            .select('*')
            .order('created_at', { ascending: false }); // Traz as mais recentes primeiro

        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ erro: 'Erro ao buscar tarefas no banco de dados.' });
    }
});

// Rota 2: Criar uma nova tarefa (POST)
app.post('/tarefas', async (req, res) => {
    // Pegando os dados que o usuário enviou no corpo da requisição
    const { descricao, dia_semana, responsavel } = req.body;
    
    try {
        const { data, error } = await supabase
            .from('tarefas')
            .insert([
                { descricao, dia_semana, responsavel }
            ])
            .select(); // Retorna os dados recém-inseridos

        if (error) throw error;
        
        res.status(201).json({ 
            mensagem: 'Tarefa criada com sucesso!', 
            tarefa: data[0] 
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ erro: 'Erro ao criar a tarefa no banco de dados.' });
    }
});

// ==========================================
// INICIANDO O SERVIDOR
// ==========================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando lindamente na porta ${PORT}`);
});