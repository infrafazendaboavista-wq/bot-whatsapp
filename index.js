const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('qr', qr => {
  console.log('📲 Escaneie o QR code com seu WhatsApp:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('✅ Bot está pronto e funcionando!');
});

client.on('message', message => {
  const msg = message.body.toLowerCase();

  // ⏰ Verificação de horário atual
  const now = new Date();
  const hour = now.getHours();
  const day = now.getDay(); // 0 = domingo, 6 = sábado

  const isWeekday = day >= 1 && day <= 5;
  const isSaturday = day === 6;

  const isOpen =
    (isWeekday && hour >= 8 && hour < 11) ||
    (isWeekday && hour >= 12 && hour < 18) ||
    (isSaturday && hour >= 8 && hour < 12);

  // 🕒 Perguntas sobre horário de funcionamento
  const isSchedule = msg.includes('horário') || msg.includes('funcionamento') || msg.includes('abre') || msg.includes('abrem') || msg.includes('hoje');

  if (isSchedule) {
    message.reply(
      '🕒 Nosso horário de funcionamento é:\n' +
      'Segunda a sexta: 08h às 18h\n' +
      '⏸ Intervalo de almoço: 11h às 12h\n' +
      'Sábado: 08h às 12h\n' +
      '❌ Domingo: fechado'
    );
    return;
  }

  // 🕔 Pergunta se está aberto agora
  if (msg.includes('estão abertos') || msg.includes('estão funcionando')) {
    if (isOpen) {
      message.reply('✅ Sim, estamos funcionando agora!');
    } else {
      message.reply(
        '❌ No momento estamos fechados.\n' +
        '🕒 Nosso horário é:\n' +
        'Seg a Sex: 08h às 18h (almoço das 11h às 12h)\n' +
        'Sáb: 08h às 12h\n' +
        'Dom: fechado'
      );
    }
    return;
  }

  // 🧠 Lógica de atendimento com menu
  const isClient = msg.includes('sou cliente') || msg.includes('sou um cliente') || msg.includes('cliente');
  const isNotClient = msg.includes('não sou cliente') || msg.includes('não sou um cliente') || msg.includes('não cliente');

  const choseRental = msg.includes('1') || msg.includes('locação');
  const choseMaintenance = msg.includes('2') || msg.includes('manutenção');
  const choseAdmin = msg.includes('3') || msg.includes('administração') || msg.includes('comercial');

  if (choseRental) {
    message.reply(
      '📦 Atendimento - Locação:\n' +
      '📧 Email: fidencio@lavrasgarden.com.br\n' +
      '📞 Telefone: (35) 9 9137-0859'
    );
  } else if (choseMaintenance) {
    if (isClient) {
      message.reply(
        '🔧 Atendimento - Manutenção (somente clientes):\n' +
        '📧 Email: marcelo@lavrasgarden.com.br\n' +
        '📞 Telefone: (35) 9 9218-0044'
      );
    } else {
      message.reply('⚠️ Serviços de manutenção são exclusivos para clientes.');
    }
  } else if (choseAdmin) {
    message.reply('📋 Atendimento - Administração:\n📧 Email: lara@lavrasgarden.com.br');
  } else {
    message.reply(
      '👋 Olá! Bem-vindo ao atendimento Lavras Garden.\n' +
      'Por favor, escolha uma opção:\n' +
      '1️⃣ Locação\n' +
      '2️⃣ Manutenção\n' +
      '3️⃣ Administração\n' +
      'E informe se você é cliente ou não.'
    );
  }
});

client.initialize();