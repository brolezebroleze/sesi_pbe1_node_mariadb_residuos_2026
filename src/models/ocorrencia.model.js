const con = require("../config/db");

const cadastrar = async (dados) => {
    const [resultado] = await con.query("INSERT INTO ocorrencia SET ?;", [
        dados,
    ]);

    return {
        id: resultado.insertId,
        ...dados,
    };
};

const listar = async () => {
    const [resultado] = await con.query("SELECT * FROM ocorrencia;");

    return resultado;
};

const buscar = async (id) => {
    const [resultado] = await con.query(
        "SELECT * FROM ocorrencia WHERE id = ?;",
        [id],
    );

    return resultado;
};

const atualizar = async (dados, id) => {
    const [resultado] = await con.query(
        "UPDATE ocorrencia SET ? WHERE id = ?;",
        [dados, id],
    );

    return resultado;
};

const excluir = async (id) => {
    const [resultado] = await con.query(
        "DELETE FROM ocorrencia WHERE id = ?;",
        [id],
    );

    return resultado;
};

const resumo = async () => {
    const [resultado] = await con.query(
        `
            SELECT COUNT(*) AS totalTratados
            FROM ocorrencia
            WHERE status = 'Tratado';
        `,
    );

    return { totalTratados: Number(resultado[0].totalTratados) };
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    resumo,
};
