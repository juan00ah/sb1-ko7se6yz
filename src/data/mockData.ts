import { Agent, Project, ScheduleDay, MonthWork } from '../types';

// Dados reais do trabalho do Juan, atualizados pelo Max.
// Este repositório é público: nada de valores em dinheiro nem dados pessoais aqui.

export const projects: Project[] = [
  {
    id: 'jessica-sao-manuel',
    clientName: 'Jéssica (São Manuel)',
    type: 'Cozinha',
    status: 'em_andamento',
    detail: 'Instalação quase pronta — voltar segunda, 14/12, para finalizar.',
    deadline: 'Finalizar seg 14/12',
    checklists: [{ label: 'Checklist de finalização', done: 17, total: 20 }],
  },
  {
    id: 'nadia',
    clientName: 'Nádia',
    type: 'Cozinha',
    status: 'em_andamento',
    detail: 'Instalação em andamento, com portas de correr e perfis de LED.',
    deadline: 'Prazo qua 23/12',
    checklists: [
      { label: 'Carregamento', done: 23, total: 24 },
      { label: 'Instalação', done: 4, total: 10 },
      { label: 'Cortes (LED e trilhos)', done: 0, total: 21 },
    ],
  },
  {
    id: 'fabio-193',
    clientName: 'Fábio 193',
    type: 'Apartamento',
    status: 'futuro',
    detail: 'Próximo serviço grande. Ainda não iniciado.',
  },
  {
    id: 'fabio-191',
    clientName: 'Fábio 191',
    type: 'Apartamento',
    status: 'finalizado',
    detail: 'Serviço concluído.',
    progress: 100,
  },
  {
    id: 'aquiles',
    clientName: 'Aquiles',
    type: 'Móveis planejados',
    status: 'finalizado',
    detail: 'Serviço concluído.',
    progress: 100,
  },
  {
    id: 'mariane',
    clientName: 'Mariane',
    type: 'Móveis planejados',
    status: 'finalizado',
    detail: 'Serviço concluído.',
    progress: 100,
  },
  {
    id: 'murilo',
    clientName: 'Murilo',
    type: 'Móveis planejados',
    status: 'finalizado',
    detail: 'Serviço concluído.',
    progress: 100,
  },
  {
    id: 'novo-sandro',
    clientName: 'Novo Sandro',
    type: 'Bancada e cabeceira',
    status: 'finalizado',
    detail: 'Serviço concluído.',
    progress: 100,
  },
];

export const agents: Agent[] = [
  {
    id: 'resumo-manha',
    name: 'Resumo da manhã',
    description:
      'Todo dia cedinho, o Max monta o resumo do dia: agenda, remédios, tempo em Botucatu e o que tem de bom na cidade.',
    schedule: 'Todos os dias, às 7h',
    status: 'active',
    capabilities: ['agenda do dia', 'tempo', 'eventos da cidade'],
  },
  {
    id: 'lembretes-remedios',
    name: 'Lembretes de remédios',
    description:
      'Avisa nos horários certos de cada remédio do tratamento, sem deixar passar nenhuma dose.',
    schedule: 'Nos horários de cada dose',
    status: 'active',
    capabilities: ['horários certos', 'calendário', 'chat'],
  },
  {
    id: 'monitor-voos',
    name: 'Monitor de voos São Paulo–Lisboa',
    description:
      'Acompanha os preços das passagens para a mudança para Lisboa e avisa quando aparece uma boa oportunidade.',
    schedule: 'Toda segunda de manhã',
    status: 'active',
    capabilities: ['preços por mês', 'alerta de queda'],
  },
  {
    id: 'resumo-gmail',
    name: 'Resumo do Gmail',
    description:
      'Lê os e-mails novos e resume só o que importa: contas chegando, entregas e mudanças em viagens.',
    schedule: 'Todos os dias, à tarde',
    status: 'active',
    capabilities: ['contas', 'entregas', 'viagens'],
  },
  {
    id: 'alertas-suplementos',
    name: 'Alertas de suplementos',
    description:
      'Controla o estoque de whey e pré-treino, avisa antes de acabar e fica de olho em ofertas.',
    schedule: 'Toda segunda + aviso antes de acabar',
    status: 'active',
    capabilities: ['estoque', 'ofertas', 'lembrete de reposição'],
  },
  {
    id: 'checklists-corte-facil',
    name: 'Checklists Corte Fácil',
    description:
      'Organiza os checklists de cada instalação — carregamento, cortes e montagem — sempre marcáveis e sem perder nada.',
    schedule: 'Sempre que você pede',
    status: 'active',
    capabilities: ['carregamento', 'plano de cortes', 'instalação'],
  },
];

// Dias trabalhados por mês (jul–dez/2026). Total: 83,5 dias até 09/12/2026.
export const workByMonth: MonthWork[] = [
  { month: 'Jul', dias: 12 },
  { month: 'Ago', dias: 15 },
  { month: 'Set', dias: 16.5 },
  { month: 'Out', dias: 17 },
  { month: 'Nov', dias: 15 },
  { month: 'Dez*', dias: 8 },
];

export const nextSteps: string[] = [
  'Segunda 14/12 de manhã: finalizar a cozinha da Jéssica em São Manuel.',
  'Segunda à tarde: voltar para a instalação da Nádia.',
  'Cortar os perfis de LED e trilhos da Nádia (21 cortes em 9 barras).',
  'Entregar a cozinha da Nádia até quarta, 23/12.',
];

export const scheduleWeek: ScheduleDay[] = [
  {
    dayLabel: 'Segunda',
    dateLabel: '14/12',
    items: [
      { time: '7h', title: 'Checklist da Jéssica', detail: 'Conferir os itens antes de sair', kind: 'trabalho' },
      { time: 'Manhã', title: 'São Manuel — finalizar a Jéssica', kind: 'trabalho' },
      { time: '8h15', title: 'Falar com o Bruno', detail: 'Avisar do retorno após o almoço', kind: 'conversa' },
      { time: '8h20', title: 'Falar com o Kleber', detail: 'Perguntas sobre o Fábio 194', kind: 'conversa' },
      { time: '13h', title: 'Remédio', detail: 'Levar na bolsa', kind: 'remedio' },
      { time: 'Tarde', title: 'Instalação da Nádia', detail: 'Dia seco — melhor janela da semana', kind: 'trabalho' },
    ],
  },
  {
    dayLabel: 'Terça',
    dateLabel: '15/12',
    items: [
      { time: 'Dia todo', title: 'Instalação da Nádia', detail: 'Chuva prevista — trabalho interno', kind: 'trabalho' },
      { time: '13h', title: 'Remédio', kind: 'remedio' },
    ],
  },
  {
    dayLabel: 'Quarta',
    dateLabel: '16/12',
    items: [
      { time: 'Dia todo', title: 'Instalação da Nádia', detail: 'Dia mais chuvoso da semana — trabalho interno', kind: 'clima' },
    ],
  },
  {
    dayLabel: 'Quinta',
    dateLabel: '17/12',
    items: [
      { time: 'Dia todo', title: 'Instalação da Nádia', detail: 'Chuva prevista — trabalho interno', kind: 'trabalho' },
    ],
  },
  {
    dayLabel: 'Sexta',
    dateLabel: '18/12',
    items: [
      { time: 'Dia todo', title: 'Instalação da Nádia', detail: 'Reta final antes do prazo', kind: 'trabalho' },
    ],
  },
];
