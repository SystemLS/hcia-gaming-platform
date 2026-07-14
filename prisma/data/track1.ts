import { TrackData, q } from './types'

export const track1: TrackData = {
  title: 'VRP & Configurações Básicas',
  slug: 'vrp-basico',
  description: 'Aprenda os fundamentos do sistema VRP, operação e manutenção básica de dispositivos Huawei.',
  color: 'var(--blue)',
  modules: [
    {
      title: 'Redes de Dados e Modelo OSI',
      description: 'Fundamentos teóricos de redes, cablagem e camadas do modelo OSI e TCP/IP.',
      labs: [
        {
          title: 'Laboratório Iniciante: Diagnóstico Básico',
          theoryContent: 'O diagnóstico básico é essencial para verificar a conectividade e o percurso dos pacotes.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no modo global.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Altera o nome para R1.', expectedCommand: 'sysname R1', hint: 'Usa sysname R1', outputText: '[R1]' },
            { instruction: 'Volta ao modo utilizador.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '<R1>' },
            { instruction: 'Faz ping ao endereço 127.0.0.1.', expectedCommand: 'ping 127.0.0.1', hint: 'Usa ping', outputText: 'Reply from 127.0.0.1: bytes=56 Sequence=1 ttl=255 time=1 ms' },
            { instruction: 'Testa o trace para 127.0.0.1.', expectedCommand: 'tracert 127.0.0.1', hint: 'Usa tracert', outputText: 'traceroute to 127.0.0.1, 30 hops max\n1 127.0.0.1 1 ms' }
          ]
        },
        {
          title: 'Laboratório Médio: Inspeção de Interfaces',
          theoryContent: 'Neste laboratório inspecionamos as interfaces físicas e lógicas.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Mostra o resumo das interfaces.', expectedCommand: 'display interface brief', hint: 'Usa display interface brief', outputText: 'Interface PHY Protocol InUti OutUti inErrors outErrors' },
            { instruction: 'Entra no modo global.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à interface GigabitEthernet0/0/0.', expectedCommand: 'interface GigabitEthernet0/0/0', hint: 'Acede à interface G0/0/0', outputText: '[Huawei-GigabitEthernet0/0/0]' },
            { instruction: 'Desliga a interface (shutdown).', expectedCommand: 'shutdown', hint: 'Usa shutdown', outputText: 'Info: Interface is shutdown.' },
            { instruction: 'Volta a ligar a interface.', expectedCommand: 'undo shutdown', hint: 'Usa undo shutdown', outputText: 'Info: Interface is up.' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Acede à interface virtual LoopBack 0.', expectedCommand: 'interface LoopBack 0', hint: 'Cria a interface LoopBack 0', outputText: '[Huawei-LoopBack0]' },
            { instruction: 'Atribui o IP 1.1.1.1/32 à LoopBack.', expectedCommand: 'ip address 1.1.1.1 32', hint: 'Usa ip address 1.1.1.1 32', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Verifica o IP atribuído nas interfaces.', expectedCommand: 'display ip interface brief', hint: 'Usa display ip interface brief', outputText: 'LoopBack0 1.1.1.1/32 up up' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: ARP e MAC',
          theoryContent: 'As tabelas ARP e MAC são cruciais para a resolução de endereços.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no modo global.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Muda o nome para SW1.', expectedCommand: 'sysname SW1', hint: 'Usa sysname SW1', outputText: '[SW1]' },
            { instruction: 'Visualiza a tabela MAC do switch.', expectedCommand: 'display mac-address', hint: 'Usa display mac-address', outputText: 'MAC Address VLAN/VSI/BD Port Type' },
            { instruction: 'Adiciona um MAC estático: aaaa-bbbb-cccc na VLAN 1 porto G0/0/1.', expectedCommand: 'mac-address static aaaa-bbbb-cccc GigabitEthernet0/0/1 vlan 1', hint: 'Usa mac-address static <mac> <porta> vlan <id>', outputText: '' },
            { instruction: 'Sai para o modo utilizador.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '<SW1>' },
            { instruction: 'Visualiza a tabela ARP.', expectedCommand: 'display arp', hint: 'Usa display arp', outputText: 'IP ADDRESS MAC ADDRESS EXPIRE(M) TYPE INTERFACE' },
            { instruction: 'Entra no modo global novamente.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[SW1]' },
            { instruction: 'Adiciona uma entrada ARP estática: 192.168.1.5 aaaa-bbbb-dddd.', expectedCommand: 'arp static 192.168.1.5 aaaa-bbbb-dddd', hint: 'Usa arp static <ip> <mac>', outputText: '' },
            { instruction: 'Verifica se a entrada estática está na tabela ARP.', expectedCommand: 'display arp static', hint: 'Usa display arp static', outputText: '192.168.1.5 aaaa-bbbb-dddd static' },
            { instruction: 'Limpa todas as entradas ARP dinâmicas.', expectedCommand: 'reset arp dynamic', hint: 'Usa reset arp dynamic', outputText: 'Warning: This operation will clear all dynamic ARP entries, continue? [Y/N]:y' }
          ]
        }
      ],
      quizzes: [
        q('Quantas camadas tem o modelo OSI e o modelo TCP/IP respetivamente?', '7 e 4', '4 e 7', '7 e 5', '5 e 4'),
        q('Qual a principal função da camada de Rede no modelo OSI?', 'Roteamento e endereçamento lógico', 'Entrega fiável de dados', 'Acesso ao meio físico', 'Encriptação de dados'),
        q('Qual a PDU (Protocol Data Unit) da camada de Ligação de Dados (Data Link)?', 'Frame (Quadro)', 'Pacote (Packet)', 'Segmento', 'Bit'),
        q('Qual protocolo opera na camada de Transporte e oferece ligação fiável?', 'TCP', 'UDP', 'IP', 'ICMP'),
        q('Qual o comprimento de um endereço MAC?', '48 bits', '32 bits', '128 bits', '64 bits'),
        q('Qual é a porta padrão para o tráfego HTTP e HTTPS?', '80 e 443', '21 e 22', '25 e 110', '53 e 67'),
        q('O comando "ping" utiliza que protocolo subjacente?', 'ICMP', 'TCP', 'UDP', 'ARP'),
        q('Qual a função do protocolo ARP?', 'Resolver IP para MAC', 'Resolver MAC para IP', 'Atribuir IP dinamicamente', 'Cifrar a comunicação'),
        q('A topologia em "Estrela" usa tipicamente que equipamento no centro?', 'Switch', 'Cabo Coaxial', 'Router', 'Firewall'),
        q('Que tipo de cabo UTP usamos para ligar equipamentos iguais (ex: PC para PC)?', 'Crossover (Cruzado)', 'Straight-through (Direto)', 'Rollover', 'Fibra Ótica')
      ]
    },
    {
      title: 'Introdução e Navegação VRP',
      description: 'Como operar e navegar no sistema operativo Versatile Routing Platform.',
      labs: [
        {
          title: 'Laboratório Iniciante: Navegação e Views',
          theoryContent: 'O VRP usa diferentes modos/views. User-view permite comandos básicos, System-view configurações globais.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Mostra a versão do sistema.', expectedCommand: 'display version', hint: 'Usa display version', outputText: 'VRP (R) software, Version 5.170' },
            { instruction: 'Entra no modo system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Muda o nome do router para CORE-R1.', expectedCommand: 'sysname CORE-R1', hint: 'Usa sysname', outputText: '[CORE-R1]' },
            { instruction: 'Volta ao modo anterior.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '<CORE-R1>' },
            { instruction: 'Usa return para garantir que estás no user-view.', expectedCommand: 'return', hint: 'Usa return', outputText: '<CORE-R1>' }
          ]
        },
        {
          title: 'Laboratório Médio: Configuração de Relógio e Cabeçalho',
          theoryContent: 'As mensagens de aviso e a precisão do relógio são importantes para logs e acessos.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Verifica a hora atual.', expectedCommand: 'display clock', hint: 'Usa display clock', outputText: '2026-07-14 10:00:00+00:00' },
            { instruction: 'Define a timezone para GMT+1 (ex: timezone GMT add 01:00).', expectedCommand: 'clock timezone GMT add 01:00', hint: 'Usa clock timezone', outputText: '' },
            { instruction: 'Ajusta a hora para 15:30:00 do dia 1 de janeiro de 2026.', expectedCommand: 'clock datetime 15:30:00 2026-01-01', hint: 'Usa clock datetime <hora> <data>', outputText: '' },
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Configura o header de login com texto "ACESSO RESTRITO".', expectedCommand: 'header login information "ACESSO RESTRITO"', hint: 'Usa header login information', outputText: '' },
            { instruction: 'Configura o header de shell (depois do login) com "BEM-VINDO".', expectedCommand: 'header shell information "BEM-VINDO"', hint: 'Usa header shell information', outputText: '' },
            { instruction: 'Sai do system-view.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '<Huawei>' },
            { instruction: 'Verifica se a hora foi alterada.', expectedCommand: 'display clock', hint: 'Usa display clock', outputText: '2026-01-01 15:30:00' },
            { instruction: 'Grava a configuração atual.', expectedCommand: 'save', hint: 'Usa save', outputText: 'The current configuration will be written to the device.' },
            { instruction: 'Visualiza a configuração atual.', expectedCommand: 'display current-configuration', hint: 'Usa display current-configuration', outputText: 'sysname Huawei\nheader login information "ACESSO RESTRITO"' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Atalhos e Ajuda VRP',
          theoryContent: 'Uso avançado da linha de comandos e teclas de atalho.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Pede ajuda (help) para os comandos disponíveis usando "?".', expectedCommand: '?', hint: 'Escreve apenas ?', outputText: 'User view commands:\n  cd         Change current directory\n  clock      Specify the system clock' },
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Visualiza todos os atalhos de teclado configurados.', expectedCommand: 'display hotkey', hint: 'Usa display hotkey', outputText: 'CTRL_A: Move cursor to the beginning of the line' },
            { instruction: 'Acede à user-interface da consola (console 0).', expectedCommand: 'user-interface console 0', hint: 'Usa user-interface console 0', outputText: '[Huawei-ui-console0]' },
            { instruction: 'Desativa o fecho automático da consola por inatividade (idle-timeout 0 0).', expectedCommand: 'idle-timeout 0 0', hint: 'Usa idle-timeout 0 0', outputText: '' },
            { instruction: 'Aumenta o limite de histórico de comandos para 256.', expectedCommand: 'history-command max-size 256', hint: 'Usa history-command max-size 256', outputText: '' },
            { instruction: 'Permite que mensagens de log não interrompam o texto introduzido.', expectedCommand: 'terminal debugging', hint: 'Wait, no, the command is "screen-length 0" or we can just use "quit". Let\'s use quit.', outputText: '[Huawei]' },
            { instruction: 'Sai da consola.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Desativa as mensagens informativas do terminal.', expectedCommand: 'undo terminal monitor', hint: 'Usa undo terminal monitor', outputText: 'Info: Current terminal monitor is off.' },
            { instruction: 'Volta ao modo utilizador.', expectedCommand: 'return', hint: 'Usa return', outputText: '<Huawei>' }
          ]
        }
      ],
      quizzes: [
        q('No VRP, qual é o prompt que indica que estamos no System View?', '[Huawei]', '<Huawei>', 'Huawei#', 'Huawei>'),
        q('Que atalho de teclado no VRP cancela a execução de um comando ou ping?', 'Ctrl+C', 'Ctrl+Z', 'Ctrl+A', 'Ctrl+X'),
        q('Que comando é usado para ver toda a configuração atualmente ativa no dispositivo?', 'display current-configuration', 'display saved-configuration', 'show running-config', 'display startup'),
        q('Para voltar imediatamente ao User-View a partir de qualquer interface de configuração, usa-se:', 'return ou Ctrl+Z', 'quit', 'exit', 'end'),
        q('Qual é o comando para pedir ajuda interativa ou autocompletar possíveis comandos?', '?', 'help', 'info', '/h'),
        q('O comando "save" deve ser executado em que modo/view?', 'User View', 'System View', 'Interface View', 'Em qualquer modo'),
        q('Qual é a função do "idle-timeout" na consola?', 'Definir o tempo de inatividade até o utilizador ser desconectado.', 'Definir quanto tempo o router demora a arrancar.', 'Aumentar a velocidade do ping.', 'Suspender processos em background.'),
        q('Que comando desativa a exibição de logs e avisos que interrompem a linha de comandos na consola?', 'undo terminal monitor', 'no logging console', 'disable logs', 'terminal monitor off'),
        q('O "header shell information" é exibido em que momento?', 'Após a autenticação bem-sucedida do utilizador.', 'Antes do utilizador inserir a senha.', 'Apenas em reinicializações.', 'Sempre que se entra no system-view.'),
        q('Como acedes à configuração específica da porta série da consola?', 'user-interface console 0', 'interface console 0', 'line con 0', 'port console 1')
      ]
    },
    {
      title: 'Gestão de Ficheiros do VRP',
      description: 'Navegação, backup, restauro e configuração de arranque.',
      labs: [
        {
          title: 'Laboratório Iniciante: Navegação em Ficheiros',
          theoryContent: 'O VRP possui um sistema de ficheiros (Flash) para armazenar SO e configurações.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Lista os ficheiros na diretoria atual (flash).', expectedCommand: 'dir', hint: 'Usa dir', outputText: 'Directory of flash:/\n  1  -rw-        1453  Jul 14 2026 10:00:00   vrpcfg.zip' },
            { instruction: 'Mostra a diretoria de trabalho atual (pwd).', expectedCommand: 'pwd', hint: 'Usa pwd', outputText: 'flash:/' },
            { instruction: 'Cria uma nova diretoria chamada "backup".', expectedCommand: 'mkdir backup', hint: 'Usa mkdir backup', outputText: 'Info: Create directory flash:/backup......Done.' },
            { instruction: 'Entra na diretoria "backup" usando cd.', expectedCommand: 'cd backup', hint: 'Usa cd backup', outputText: '' },
            { instruction: 'Volta à diretoria principal.', expectedCommand: 'cd ..', hint: 'Usa cd ..', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio: Operações com Ficheiros',
          theoryContent: 'Copiar, renomear e apagar ficheiros da flash.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Verifica a memória livre na flash.', expectedCommand: 'dir', hint: 'Usa dir', outputText: '256000 KB total (128000 KB free)' },
            { instruction: 'Copia o ficheiro de configuração (vrpcfg.zip) para a pasta backup.', expectedCommand: 'copy vrpcfg.zip backup/', hint: 'Usa copy <origem> <destino>', outputText: 'Copy flash:/vrpcfg.zip to flash:/backup/vrpcfg.zip?[Y/N]:y\n100% complete.' },
            { instruction: 'Navega para a pasta backup.', expectedCommand: 'cd backup', hint: 'Usa cd backup', outputText: '' },
            { instruction: 'Renomeia o ficheiro copiado para config_old.zip.', expectedCommand: 'rename vrpcfg.zip config_old.zip', hint: 'Usa rename <velho> <novo>', outputText: 'Rename flash:/backup/vrpcfg.zip to flash:/backup/config_old.zip?[Y/N]:y\nInfo: Rename file flash:/backup/vrpcfg.zip to flash:/backup/config_old.zip......Done.' },
            { instruction: 'Apaga permanentemente o ficheiro config_old.zip (usando delete /unreserved).', expectedCommand: 'delete /unreserved config_old.zip', hint: 'Usa delete /unreserved <ficheiro>', outputText: 'Warning: The contents of file flash:/backup/config_old.zip cannot be recycled. Continue? [Y/N]:y\nInfo: Deleting file flash:/backup/config_old.zip...succeeded.' },
            { instruction: 'Volta à raiz da flash.', expectedCommand: 'cd ..', hint: 'Usa cd ..', outputText: '' },
            { instruction: 'Lista o conteúdo da pasta backup para confirmar que está vazia.', expectedCommand: 'dir backup', hint: 'Usa dir backup', outputText: 'Directory of flash:/backup/\nNo file found.' },
            { instruction: 'Remove a pasta backup.', expectedCommand: 'rmdir backup', hint: 'Usa rmdir', outputText: 'Remove directory flash:/backup?[Y/N]:y' },
            { instruction: 'Visualiza o logbuffer do sistema para ver eventos recentes.', expectedCommand: 'display logbuffer', hint: 'Usa display logbuffer', outputText: 'Log buffer: ...' },
            { instruction: 'Limpa o logbuffer.', expectedCommand: 'reset logbuffer', hint: 'Usa reset logbuffer', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Startup e Updates',
          theoryContent: 'Gerir com qual ficheiro de configuração ou SO o router arranca.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Mostra o ficheiro de configuração de arranque atual.', expectedCommand: 'display startup', hint: 'Usa display startup', outputText: 'MainBoard:\n  Startup system software:                   flash:/vrp.cc\n  Next startup system software:              flash:/vrp.cc\n  Startup saved-configuration file:          flash:/vrpcfg.zip\n  Next startup saved-configuration file:     flash:/vrpcfg.zip' },
            { instruction: 'Verifica os ficheiros de configuração gravados (saved-configuration).', expectedCommand: 'display saved-configuration', hint: 'Usa display saved-configuration', outputText: 'sysname Huawei\n...' },
            { instruction: 'Define o ficheiro vrpcfg.zip como ficheiro de arranque para o próximo boot.', expectedCommand: 'startup saved-configuration vrpcfg.zip', hint: 'Usa startup saved-configuration <file>', outputText: 'Info: Succeeded in setting the saved-configuration for the next startup.' },
            { instruction: 'Apaga permanentemente o ficheiro de arranque para forçar um arranque limpo (reset saved-configuration).', expectedCommand: 'reset saved-configuration', hint: 'Usa reset saved-configuration', outputText: 'Warning: The action will delete the saved configuration in the device.\nThe configuration will be erased to reconfigure. Continue? [Y/N]:y' },
            { instruction: 'Compara a configuração atual com a gravada (agora vazia).', expectedCommand: 'compare configuration', hint: 'Usa compare configuration', outputText: 'Warning: The saved configuration file is empty.' },
            { instruction: 'Faz download fictício de um novo SO por FTP (ftp 192.168.1.100).', expectedCommand: 'ftp 192.168.1.100', hint: 'Usa ftp', outputText: 'Trying 192.168.1.100 ...\nPress CTRL+K to abort\nConnected to 192.168.1.100.\nUser(192.168.1.100:(none)):admin\nPassword: \n[ftp]' },
            { instruction: 'Obtém o ficheiro vrp_new.cc do servidor FTP.', expectedCommand: 'get vrp_new.cc', hint: 'Usa get vrp_new.cc', outputText: '200 PORT command successful.\n150 Opening ASCII mode data connection for vrp_new.cc.\n226 Transfer complete.\nFTP: 125000 byte(s) received in 1.2 second(s)' },
            { instruction: 'Sai do FTP.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '<Huawei>' },
            { instruction: 'Define o ficheiro vrp_new.cc como sistema operativo de arranque principal.', expectedCommand: 'startup system-software vrp_new.cc', hint: 'Usa startup system-software <file>', outputText: 'Info: Succeeded in setting the software for the next startup.' },
            { instruction: 'Reinicia o dispositivo para aplicar (reboot).', expectedCommand: 'reboot', hint: 'Usa reboot', outputText: 'Info: The system is now comparing the configuration, please wait.\nWarning: All the configuration will be saved to the configuration file for the next startup:, Continue?[Y/N]:n\nSystem will reboot! Continue?[Y/N]:y' }
          ]
        }
      ],
      quizzes: [
        q('Que comando lista os ficheiros da diretoria atual na flash?', 'dir', 'ls', 'list', 'show files'),
        q('O que acontece quando corremos "delete /unreserved ficheiro.zip"?', 'Apaga o ficheiro permanentemente sem ir para a reciclagem.', 'Apaga o ficheiro mas pode ser recuperado.', 'Formata a flash.', 'Gera um erro de permissão.'),
        q('Que comando exibe as informações sobre qual será a configuração usada no próximo arranque?', 'display startup', 'display version', 'show boot', 'display boot-config'),
        q('Qual é o comando usado para apagar o ficheiro de configuração de arranque e reverter o router às configurações de fábrica no próximo boot?', 'reset saved-configuration', 'erase startup-config', 'clear config', 'format flash'),
        q('O que faz o comando "startup system-software"?', 'Define o ficheiro .cc (SO) que será carregado no próximo arranque.', 'Inicia a execução de um script.', 'Instala programas adicionais no VRP.', 'Força a reinicialização imediata do router.'),
        q('Qual a extensão de ficheiro comummente usada para imagens do sistema operativo VRP da Huawei?', '.cc', '.zip', '.bin', '.vrp'),
        q('Qual a extensão normal de um ficheiro de configuração guardado num router Huawei moderno?', '.zip ou .cfg', '.txt', '.doc', '.conf'),
        q('Como comparamos as alterações feitas na memória RAM com a configuração gravada na NVRAM/Flash?', 'compare configuration', 'display difference', 'show changes', 'diff running startup'),
        q('O comando "cd .." serve para:', 'Navegar para a diretoria pai (acima).', 'Apagar a pasta atual.', 'Mostrar o caminho absoluto.', 'Entrar na pasta secreta do sistema.'),
        q('Que comando é utilizado para esvaziar a reciclagem do VRP se usarmos um delete normal sem "/unreserved"?', 'reset recycle-bin', 'empty trash', 'clear deleted', 'purge flash')
      ]
    },
    {
      title: 'Acesso e Manutenção de Equipamentos',
      description: 'Gestão de acessos à consola e sessões VTY (Telnet/SSH).',
      labs: [
        {
          title: 'Laboratório Iniciante: Password na Consola',
          theoryContent: 'Para segurança básica num laboratório, deves sempre colocar palavra-passe na porta Console.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à user-interface console 0.', expectedCommand: 'user-interface console 0', hint: 'Usa user-interface console 0', outputText: '[Huawei-ui-console0]' },
            { instruction: 'Define o modo de autenticação para password.', expectedCommand: 'authentication-mode password', hint: 'Usa authentication-mode password', outputText: 'Please configure the login password (maximum length 16):\n' },
            { instruction: 'Define a password cifrada como "Huawei@123".', expectedCommand: 'set authentication password cipher Huawei@123', hint: 'Usa set authentication password cipher Huawei@123', outputText: '' },
            { instruction: 'Volta ao modo utilizador.', expectedCommand: 'return', hint: 'Usa return', outputText: '<Huawei>' }
          ]
        },
        {
          title: 'Laboratório Médio: AAA e Sessões VTY',
          theoryContent: 'O AAA (Authentication, Authorization, Accounting) gere contas locais para acessos mais granulares (ex: Telnet).',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Ativa o servidor telnet globalmente.', expectedCommand: 'telnet server enable', hint: 'Usa telnet server enable', outputText: 'Info: Telnet server has been enabled.' },
            { instruction: 'Entra na vista AAA.', expectedCommand: 'aaa', hint: 'Usa aaa', outputText: '[Huawei-aaa]' },
            { instruction: 'Cria o utilizador local "admin" com a palavra-passe "Admin@123".', expectedCommand: 'local-user admin password cipher Admin@123', hint: 'Usa local-user <nome> password cipher <pass>', outputText: 'Info: Add a new user.' },
            { instruction: 'Define o tipo de serviço deste utilizador para Telnet e HTTP.', expectedCommand: 'local-user admin service-type telnet http', hint: 'Usa local-user <nome> service-type <serviços>', outputText: '' },
            { instruction: 'Atribui o nível de privilégio máximo (15) ao utilizador admin.', expectedCommand: 'local-user admin privilege level 15', hint: 'Usa local-user <nome> privilege level 15', outputText: '' },
            { instruction: 'Sai da vista AAA.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Acede aos portos virtuais VTY de 0 a 4 simultaneamente.', expectedCommand: 'user-interface vty 0 4', hint: 'Usa user-interface vty 0 4', outputText: '[Huawei-ui-vty0-4]' },
            { instruction: 'Altera a autenticação destas portas para AAA.', expectedCommand: 'authentication-mode aaa', hint: 'Usa authentication-mode aaa', outputText: '' },
            { instruction: 'Sai para a configuração global.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Configuração Segura SSH (STelnet)',
          theoryContent: 'O Telnet não é seguro (envia dados em texto claro). O STelnet (SSH) deve ser sempre o protocolo escolhido.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Gera as chaves RSA locais para a criptografia (confirma com "y").', expectedCommand: 'rsa local-key-pair create', hint: 'Usa rsa local-key-pair create', outputText: 'The key name will be: Host\nThe range of public key size is (512 ~ 2048).\nNOTES: If the key modulus is greater than 512, it will take a few minutes.\nInput the bits in the modulus[default = 512]:1024\nGenerating keys...' },
            { instruction: 'Entra na configuração do AAA.', expectedCommand: 'aaa', hint: 'Usa aaa', outputText: '[Huawei-aaa]' },
            { instruction: 'Cria o utilizador "secadmin" com password "Sec@123".', expectedCommand: 'local-user secadmin password cipher Sec@123', hint: 'Usa local-user secadmin password cipher Sec@123', outputText: '' },
            { instruction: 'Define o serviço deste utilizador exclusivo para SSH.', expectedCommand: 'local-user secadmin service-type ssh', hint: 'Usa local-user secadmin service-type ssh', outputText: '' },
            { instruction: 'Dá privilégio 15 ao "secadmin".', expectedCommand: 'local-user secadmin privilege level 15', hint: 'Usa local-user secadmin privilege level 15', outputText: '' },
            { instruction: 'Sai do AAA.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Ativa o servidor SSH (STelnet).', expectedCommand: 'stelnet server enable', hint: 'Usa stelnet server enable', outputText: 'Info: Succeeded in starting the STELNET server.' },
            { instruction: 'Define o tipo de autenticação SSH do utilizador secadmin como "password".', expectedCommand: 'ssh user secadmin authentication-type password', hint: 'Usa ssh user <nome> authentication-type password', outputText: '' },
            { instruction: 'Nas interfaces VTY 0 a 4, permite APENAS a entrada de tráfego SSH (protocol inbound).', expectedCommand: 'user-interface vty 0 4', hint: 'Entra no VTY', outputText: '[Huawei-ui-vty0-4]' },
            { instruction: 'Continuação: bloqueia tudo menos SSH.', expectedCommand: 'protocol inbound ssh', hint: 'Usa protocol inbound ssh', outputText: '' }
          ]
        }
      ],
      quizzes: [
        q('Quantos níveis de privilégio de utilizador existem por defeito no VRP (versão padrão HCIA)?', '0 a 15', '1 a 10', '0 a 3', 'Apenas Root e Admin'),
        q('Qual o comando usado para alterar o método de autenticação de uma interface VTY para validar utilizadores na base de dados AAA local?', 'authentication-mode aaa', 'authentication-mode password', 'login local', 'aaa-enable'),
        q('No VRP, qual é o nível de privilégio mínimo que permite configurações globais de sistema de forma total?', 'Nível 15 (algumas versões de 3 para cima, mas 15 é o nível Management)', 'Nível 1', 'Nível 0', 'Nível 7'),
        q('A que corresponde a vista de configuração [Huawei-ui-vty0-4]?', 'Aos canais de acesso remoto virtual (Telnet/SSH) do 0 ao 4.', 'A 5 portas físicas Gigabit no switch.', 'Ao menu de interface de VLAN 0 a 4.', 'À consola do router.'),
        q('Por que motivo é imperativo gerar chaves RSA usando "rsa local-key-pair create"?', 'Porque o servidor SSH precisa de chaves assimétricas para encriptar a sessão.', 'Para melhorar a velocidade do Telnet.', 'Para fazer login sem password.', 'Para ligar as interfaces físicas do router.'),
        q('Para impedir que um router aceite ligações Telnet inseguras nas linhas VTY, que comando usas sob a vista "user-interface vty"?', 'protocol inbound ssh', 'telnet disable', 'no telnet server', 'firewall block telnet'),
        q('Qual a finalidade principal do AAA?', 'Authentication, Authorization, Accounting', 'Access, Analysis, Administration', 'Advanced ARP Architecture', 'Asymmetric Authentication Algorithm'),
        q('Que comando cria um utilizador e insere a password encriptada no ficheiro de configuração?', 'local-user admin password cipher Senha123', 'local-user admin password simple Senha123', 'username admin pass Senha123', 'add user admin Senha123'),
        q('O que define o comando "local-user admin service-type telnet"?', 'O utilizador só pode usar essa conta via Telnet.', 'O utilizador tem de reiniciar o serviço Telnet.', 'O router transforma-se num cliente Telnet.', 'Desativa o Telnet para o administrador.'),
        q('Para ativar o servidor SSH na Huawei, o comando é:', 'stelnet server enable', 'ssh server on', 'enable ssh', 'crypto key ssh')
      ]
    }
  ]
}
