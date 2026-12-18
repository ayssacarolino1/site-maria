/* CONFIGURAÇÃO DO SITE — edite somente este arquivo. Campo vazio = o site mostra "A preencher". */
window.SITE = {
  // Só números, com país e DDD. Formato: 55 + 84 + número
  whatsapp: { clinica: "5584991872900", domiciliar: "", allcare: "5584991037178" },   // domiciliar vazio usa o da clínica
  instagram: {
    maria: "https://www.instagram.com/mariafisiofh/",
    clinica: "https://www.instagram.com/clinicafisioholisticarn/",
    allcare: "https://www.instagram.com/hospedagemposcirurgicaallcare"
  },
  formEndpoint: "",   // URL que recebe o formulário de hospedagem (ex.: Formspree ou backend próprio)
  email: "marifisio2101@gmail.com",
  endereco: "Av. Rodrigues Alves, 682 - Tirol, Natal - RN",
  enderecoAllCare: "R. Desembargador Sinval Moreira Dias, 1749 - Lagoa Nova, Natal - RN, CEP 59056-310",
  // Logos oficiais: coloque o arquivo em assets/img/ e escreva o nome, ex.: "logo-fisio.png"
  logos: { fisio: "", allcare: "" },
  // Fotos reais: mesma pasta. Chaves disponíveis estão no LEIA-ME.
  fotos: { hero: "atendimento.jpg", clinica: "maria-clinica.jpg", maria: "maria-sofa.jpg", piscina: "piscina.jpg", outros: "piscina.jpg", comum: "sala-jantar.jpg", convivencia: "mesa-convivencia.jpg", quarto: "quarto.jpg" },
  // Textos por idioma. Ex.: nome: "Maria ..." ou formacao: { pt: "...", en: "...", es: "..." }
  dados: {
    nome: "", crefito: "", formacao: "", especializacoes: "", experiencia: "", cursos: "",
    filosofia: "", historia: "", historiaClinica: "", responsavel: "", cnpj: ""
  },
  // Somente serviços CONFIRMADOS. Ex.: [{ pt: "Roupa de cama", en: "Bed linen", es: "Ropa de cama" }]
  servicosAllCare: [
    { pt: "Refeições", en: "Meals", es: "Comidas" },
    { pt: "Cuidadora", en: "Caregiver", es: "Cuidadora" },
    { pt: "Técnica de enfermagem", en: "Nursing technician", es: "Técnica de enfermería" },
    { pt: "Apoio com curativos", en: "Support with dressings", es: "Apoyo con curativos" },
    { pt: "Acompanhamento nas idas ao cirurgião", en: "Accompaniment to appointments with your surgeon", es: "Acompañamiento a las consultas con el cirujano" }
  ]
};
