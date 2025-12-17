

export interface ResultadoEnquete {
    key: number
    nome: string
    totalVotos: number
    resultado: Resultado[]
}

export interface Resultado {
    opcaoIdx: number
    texto: string
    qtdeVotos: number
    porcentagem: number; // Adiciona a porcentagem como opcional
}