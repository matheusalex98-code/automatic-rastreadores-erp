// Dados fictícios para a demonstração. Serão trocados pelas consultas ao Supabase.

export type TipoItem = "carro" | "moto" | "caminhao" | "maquina" | "barco" | "jetski" | "pessoal";
export type Perfil = "boleto" | "whatsapp";
export type StatusPagamento = "em_dia" | "a_vencer" | "atrasado";
export type TipoServico = "Instalação" | "Manutenção" | "Retirada";
export type StatusServico = "concluido" | "em_andamento" | "agendado";

export const tipoNome: Record<TipoItem, string> = {
  carro: "Carro", moto: "Moto", caminhao: "Caminhão", maquina: "Máquina",
  barco: "Barco", jetski: "Jet-ski", pessoal: "Pessoal",
};

export interface Cliente {
  id: string;
  nome: string;
  telefone: string;
  cidade: string;
  perfil: Perfil;
  mensalidade: number;
  vencimento: number; // dia do mês
  status: StatusPagamento;
  itens: { tipo: TipoItem; descricao: string; placa?: string; imei: string }[];
  desde: string;
}

export const clientes: Cliente[] = [
  { id: "c1", nome: "Marcos Vinícius Lopes", telefone: "(19) 99812-4410", cidade: "Campinas", perfil: "boleto", mensalidade: 69.9, vencimento: 10, status: "em_dia", desde: "mar/2024",
    itens: [{ tipo: "carro", descricao: "Onix LT 2021", placa: "FTR4E21", imei: "8642…0193" }] },
  { id: "c2", nome: "Transportes Vale Verde", telefone: "(19) 3242-8890", cidade: "Sumaré", perfil: "boleto", mensalidade: 389.6, vencimento: 5, status: "atrasado", desde: "ago/2023",
    itens: [
      { tipo: "caminhao", descricao: "VW Constellation 24.280", placa: "GHK2B19", imei: "8642…7731" },
      { tipo: "caminhao", descricao: "Mercedes Atego 2426", placa: "EZT7C55", imei: "8642…7732" },
      { tipo: "caminhao", descricao: "Volvo VM 270", placa: "DQP1A08", imei: "8642…7740" },
      { tipo: "carro", descricao: "Strada Freedom", placa: "GAB9D33", imei: "8642…7745" },
    ] },
  { id: "c3", nome: "Juliana Ferraz", telefone: "(19) 98144-2276", cidade: "Hortolândia", perfil: "whatsapp", mensalidade: 59.9, vencimento: 15, status: "a_vencer", desde: "jan/2025",
    itens: [{ tipo: "moto", descricao: "Honda CG 160 Fan", placa: "FKL3H72", imei: "8642…2210" }] },
  { id: "c4", nome: "Agro Santa Luzia", telefone: "(19) 3871-1102", cidade: "Mogi Mirim", perfil: "boleto", mensalidade: 239.7, vencimento: 20, status: "em_dia", desde: "jun/2024",
    itens: [
      { tipo: "maquina", descricao: "Trator John Deere 6110J", imei: "8642…5501" },
      { tipo: "maquina", descricao: "Retroescavadeira JCB 3CX", imei: "8642…5502" },
      { tipo: "carro", descricao: "Hilux SRV", placa: "FZA8J14", imei: "8642…5507" },
    ] },
  { id: "c5", nome: "Renato Albuquerque", telefone: "(19) 99733-0981", cidade: "Valinhos", perfil: "whatsapp", mensalidade: 89.9, vencimento: 15, status: "a_vencer", desde: "out/2025",
    itens: [{ tipo: "barco", descricao: "Lancha Focker 215", imei: "8642…9114" }, { tipo: "jetski", descricao: "Sea-Doo Spark", imei: "8642…9120" }] },
  { id: "c6", nome: "Patrícia Moura", telefone: "(19) 98820-6637", cidade: "Campinas", perfil: "whatsapp", mensalidade: 69.9, vencimento: 8, status: "atrasado", desde: "fev/2025",
    itens: [{ tipo: "carro", descricao: "HB20 Comfort", placa: "GDE5F60", imei: "8642…3381" }] },
  { id: "c7", nome: "Dona Zilda Pereira", telefone: "(19) 99201-1450", cidade: "Paulínia", perfil: "whatsapp", mensalidade: 49.9, vencimento: 12, status: "em_dia", desde: "set/2025",
    itens: [{ tipo: "pessoal", descricao: "Rastreador portátil", imei: "8642…4470" }] },
  { id: "c8", nome: "Leandro Tavares", telefone: "(19) 98877-3304", cidade: "Indaiatuba", perfil: "boleto", mensalidade: 69.9, vencimento: 18, status: "a_vencer", desde: "nov/2026",
    itens: [{ tipo: "carro", descricao: "Corolla XEi 2023", placa: "GKM2E87", imei: "8642…6612" }] },
  { id: "c9", nome: "Fernanda Castro", telefone: "(19) 99456-7718", cidade: "Sumaré", perfil: "boleto", mensalidade: 59.9, vencimento: 10, status: "em_dia", desde: "abr/2026",
    itens: [{ tipo: "moto", descricao: "Yamaha Fazer 250", placa: "FPO6G41", imei: "8642…8804" }] },
];

export interface Servico {
  id: string;
  numero: number;
  tipo: TipoServico;
  horario: string; // HH:MM
  clienteId: string;
  item: string;
  placa?: string;
  endereco: string;
  instalador: "Rafael" | "Diego";
  status: StatusServico;
  fotos: { nome: string; obrigatoria: boolean; enviadaAs?: string }[];
}

const fotosPadrao = (enviadas: number, horas: string[] = []) =>
  [
    { nome: "Local onde o rastreador ficou", obrigatoria: true },
    { nome: "Painel ligado com o veículo", obrigatoria: true },
    { nome: "Frente do veículo com a placa", obrigatoria: true },
  ].map((f, i) => (i < enviadas ? { ...f, enviadaAs: horas[i] ?? "—" } : f));

export const servicos: Servico[] = [
  { id: "s1", numero: 1482, tipo: "Instalação", horario: "08:30", clienteId: "c8", item: "Corolla XEi 2023", placa: "GKM2E87", endereco: "Rua Pedro Anderson, 220, Indaiatuba", instalador: "Rafael", status: "concluido", fotos: fotosPadrao(3, ["09:12", "09:14", "09:15"]) },
  { id: "s2", numero: 1483, tipo: "Manutenção", horario: "09:30", clienteId: "c2", item: "Mercedes Atego 2426", placa: "EZT7C55", endereco: "Rod. Anhanguera, km 118, Sumaré", instalador: "Diego", status: "concluido", fotos: fotosPadrao(3, ["10:02", "10:05", "10:06"]) },
  { id: "s3", numero: 1484, tipo: "Instalação", horario: "11:00", clienteId: "c4", item: "Retroescavadeira JCB 3CX", endereco: "Estrada Municipal MMR-040, Mogi Mirim", instalador: "Rafael", status: "em_andamento", fotos: fotosPadrao(1, ["11:41"]) },
  { id: "s4", numero: 1485, tipo: "Retirada", horario: "13:30", clienteId: "c6", item: "HB20 Comfort", placa: "GDE5F60", endereco: "Av. Brasil, 1780, Campinas", instalador: "Diego", status: "agendado", fotos: fotosPadrao(0) },
  { id: "s5", numero: 1486, tipo: "Instalação", horario: "15:00", clienteId: "c5", item: "Sea-Doo Spark", endereco: "Marina Represa, píer 4, Valinhos", instalador: "Rafael", status: "agendado", fotos: fotosPadrao(0) },
  { id: "s6", numero: 1487, tipo: "Instalação", horario: "16:30", clienteId: "c9", item: "Yamaha Fazer 250", placa: "FPO6G41", endereco: "Rua Ipiranga, 45, Sumaré", instalador: "Diego", status: "agendado", fotos: fotosPadrao(0) },
];

export const agora = "11:50"; // horário fixo da demonstração

export const COMISSAO_INSTALACAO = 100;

export const instaladores = [
  { nome: "Rafael Souza", curto: "Rafael" as const, telefone: "(19) 99102-3345", instalacoesMes: 23, manutencoesMes: 6, pagoAte: "30/11" },
  { nome: "Diego Martins", curto: "Diego" as const, telefone: "(19) 98761-0092", instalacoesMes: 17, manutencoesMes: 9, pagoAte: "30/11" },
];

export const ponto = {
  nome: "Camila Rocha",
  cargo: "Administrativo",
  hoje: [
    { tipo: "Entrada", hora: "08:02" },
    { tipo: "Saída almoço", hora: "12:00", previsto: true },
    { tipo: "Volta almoço", hora: "13:00", previsto: true },
    { tipo: "Saída", hora: "17:00", previsto: true },
  ],
  semana: [
    { dia: "Seg 14", entrada: "07:58", almoco: "12:01–13:00", saida: "17:04", saldo: "+0:05" },
    { dia: "Ter 15", entrada: "08:10", almoco: "12:00–13:02", saida: "17:00", saldo: "−0:12" },
    { dia: "Qua 16", entrada: "08:01", almoco: "12:05–13:05", saida: "17:31", saldo: "+0:30" },
    { dia: "Qui 17", entrada: "08:02", almoco: "—", saida: "—", saldo: "em curso" },
  ],
  bancoHoras: "+3:42",
};

export const resumoFinanceiro = {
  recebidoMes: 18240.5,
  aReceber: 6912.3,
  emAtraso: 1874.2,
  clientesAtivos: 214,
  itensRastreados: 296,
};

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const clientePorId = (id: string) => clientes.find((c) => c.id === id)!;
