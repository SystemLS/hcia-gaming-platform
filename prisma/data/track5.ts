import { TrackData, q } from './types'

export const track5: TrackData = {
  title: 'Tecnologias WAN, IPv6 e Modernas',
  slug: 'wan-ipv6-modern',
  description: 'Conceitos avançados (IPv6, WLAN, PPP, SDN e Automação).',
  color: 'var(--yellow)',
  modules: [
    {
      title: 'Protocolos WAN e Enlace (PPP)',
      description: 'Estabelecimento de links serial WAN ponto-a-ponto com PPP e PPPoE.',
      labs: [
        {
          title: 'Laboratório Iniciante: Ativação PPP Básico',
          theoryContent: 'O Point-to-Point Protocol (PPP) é o padrão na encapsulação em links seriais e suporta autenticação PAP e CHAP.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à interface Serial 1/0/0.', expectedCommand: 'interface Serial 1/0/0', hint: 'Entra na interface', outputText: '[Huawei-Serial1/0/0]' },
            { instruction: 'Muda o encapsulamento do link para PPP (na Huawei, o padrão serial pode já ser PPP, mas confirmamos).', expectedCommand: 'link-protocol ppp', hint: 'Usa link-protocol ppp', outputText: '' },
            { instruction: 'Configura o endereço IP da interface Ponto-a-Ponto (10.1.1.1/30).', expectedCommand: 'ip address 10.1.1.1 30', hint: 'Usa ip address', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        },
        {
          title: 'Laboratório Médio: Autenticação PPP PAP (Password Authentication Protocol)',
          theoryContent: 'O PAP envia o utilizador e a senha em texto claro numa via de 2 vias (2-way handshake). O router Local (Autenticador) verifica o router Remoto (Peer).',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no AAA para criar a conta local.', expectedCommand: 'aaa', hint: 'Usa aaa', outputText: '[Huawei-aaa]' },
            { instruction: 'Cria o utilizador R2_User com senha R2Pass (para o router R2 remoto).', expectedCommand: 'local-user R2_User password cipher R2Pass', hint: 'Cria o user', outputText: '' },
            { instruction: 'Define o serviço deste utilizador para PPP.', expectedCommand: 'local-user R2_User service-type ppp', hint: 'Usa local-user <nome> service-type ppp', outputText: '' },
            { instruction: 'Sai do AAA.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Acede à interface Serial 1/0/0 (que atua como Servidor PAP).', expectedCommand: 'interface Serial 1/0/0', hint: 'Entra na interface', outputText: '[Huawei-Serial1/0/0]' },
            { instruction: 'Define a autenticação para modo PAP.', expectedCommand: 'ppp authentication-mode pap', hint: 'Usa ppp authentication-mode pap', outputText: '' },
            { instruction: 'Sai da interface e muda para o Router R2 (Simulado: Apenas corre as configs como cliente).', expectedCommand: 'quit', hint: 'Sai', outputText: '[Huawei]' },
            { instruction: 'Acede à interface remota do cliente R2 (simulamos na S1/0/1 para este lab).', expectedCommand: 'interface Serial 1/0/1', hint: 'Entra na S1/0/1', outputText: '[Huawei-Serial1/0/1]' },
            { instruction: 'Configura o cliente PPP PAP enviando o utilizador "R2_User" e password "R2Pass".', expectedCommand: 'ppp pap local-user R2_User password cipher R2Pass', hint: 'Usa ppp pap local-user ... password cipher ...', outputText: '' },
            { instruction: 'Sai da interface e guarda a configuração.', expectedCommand: 'return', hint: 'Usa return', outputText: '<Huawei>' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Autenticação PPP CHAP (Challenge Handshake)',
          theoryContent: 'O CHAP não envia a password na rede, mas sim um Hash criptográfico usando um "Desafio", e usa 3-way handshake.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'No Autenticador, entra no AAA.', expectedCommand: 'aaa', hint: 'Usa aaa', outputText: '[Huawei-aaa]' },
            { instruction: 'Cria a conta R2_Chap_User com senha ChapPass123.', expectedCommand: 'local-user R2_Chap_User password cipher ChapPass123', hint: 'Usa local-user', outputText: '' },
            { instruction: 'Define o serviço como PPP.', expectedCommand: 'local-user R2_Chap_User service-type ppp', hint: 'Usa service-type ppp', outputText: '' },
            { instruction: 'Sai do AAA e acede à Serial 1/0/0.', expectedCommand: 'quit\ninterface Serial 1/0/0', hint: 'Podes escrever os comandos em sequência no simulador real, ou aqui 1 a 1. Tenta: interface Serial 1/0/0', outputText: '[Huawei-Serial1/0/0]' },
            { instruction: 'Define o modo de autenticação na Serial 1/0/0 para CHAP.', expectedCommand: 'ppp authentication-mode chap', hint: 'Usa ppp authentication-mode chap', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Agora na interface do "cliente" (S1/0/1), acede e configura o utilizador.', expectedCommand: 'interface Serial 1/0/1', hint: 'Entra', outputText: '[Huawei-Serial1/0/1]' },
            { instruction: 'Configura o utilizador local para a autenticação CHAP enviada ao servidor.', expectedCommand: 'ppp chap user R2_Chap_User', hint: 'Usa ppp chap user', outputText: '' },
            { instruction: 'Envia a password correspondente ao desafio CHAP.', expectedCommand: 'ppp chap password cipher ChapPass123', hint: 'Usa ppp chap password cipher', outputText: '' }
          ]
        }
      ],
      quizzes: [
        q('O PPP é formado por duas suites de protocolos principais. Quais são?', 'LCP (Link Control Protocol) e NCPs (Network Control Protocols)', 'TCP e UDP', 'IPSec e GRE', 'CHAP e PAP apenas'),
        q('O LCP (Link Control Protocol) é responsável por que fase do estabelecimento de uma sessão PPP?', 'Por negociar as opções da ligação no Data Link, como Maximum Receive Unit (MRU), Authentication (PAP/CHAP) e Magic Number.', 'Por atribuir um endereço IP à ligação ponto-a-ponto.', 'Por cifrar os pacotes P2P de ponta a ponta.', 'Apenas por fechar o link no final.'),
        q('Na fase NCP do protocolo PPP para IPv4 (chamado IPCP - IP Control Protocol), o que acontece que é único ao PPP face ao Ethernet?', 'Permite a alocação de IPs dinâmicos e permite comunicar com redes em routers cujos endereços não pertencem à mesma sub-rede (rota host /32 via interface).', 'Troca pacotes ARP para descobrir MACs.', 'Negocia a duplex speed da porta de cobre.', 'Impede a partilha de rotas OSPF.'),
        q('Uma falha comum em ligações PPP HDLC ocorre quando o LCP deteta loops L2 usando:', 'Magic Numbers duplicados recebidos de volta na porta.', 'Erros no Checksum CRC do ping.', 'Loops OSPF gerados pelo Spanning Tree.', 'Timeouts do BGP.'),
        q('O que caracteriza o PAP (Password Authentication Protocol)?', 'A palavra-passe e o utilizador viajam "em claro" (plaintext) e a verificação depende puramente de os receber no servidor. É vulnerável a interceção.', 'Envia um Challenge criptográfico antes do login.', 'Utiliza certificados X.509 digitais.', 'Autentica a MAC Address do Router Remoto em vez de usar passwords.'),
        q('O CHAP (Challenge Handshake Authentication Protocol) executa um "three-way handshake". Qual destas etapas é verdadeira?', 'O Autenticador envia um Challenge gerado aleatoriamente para o Peer para iniciar o processo.', 'O Peer é quem envia a sua própria password não codificada primeiro e espera pelo ACK.', 'O Autenticador partilha a sua Hash MD5 com o ISP globalmente.', 'Ambos trocam chaves públicas RSA.'),
        q('No VRP Huawei, como especificas o utilizador que um Cliente CHAP envia para responder ao desafio de um Servidor CHAP?', 'ppp chap user <nome_utilizador>', 'ppp authentication-mode user', 'chap client-name <nome>', 'set chap id <nome>'),
        q('Qual é o protocolo de acesso que permite usar pacotes PPP encapsulados sobre redes Ethernet (muito usado por ISPs para ligações Fibra/ADSL domésticas)?', 'PPPoE (PPP over Ethernet)', 'MPLS (Multiprotocol Label Switching)', 'HDLC Ethernet', 'VLAN 802.1Q'),
        q('Na arquitetura PPPoE, que fases compõem a sessão?', 'Fase de Discovery (PADI, PADO, PADR, PADS) e Fase de Sessão PPP.', 'Discovery, Offer, Request, ACK.', 'Syn, Syn-Ack, Ack.', 'Init, Two-Way, ExStart, Exchange, Loading, Full.'),
        q('Qual é o tamanho máximo de Payload (MTU) de um frame PPPoE standard (excluindo os 14 bytes do Header Ethernet puro)?', '1492 bytes (devido ao overhead de 8 bytes do PPPoE+PPP, descontado aos 1500 normais do Ethernet)', '1500 bytes', '1400 bytes', '1518 bytes')
      ]
    },
    {
      title: 'Fundamentos e Roteamento IPv6',
      description: 'Endereçamento de 128-bits, SLAAC, EUI-64 e Estático.',
      labs: [
        {
          title: 'Laboratório Iniciante: Configuração EUI-64',
          theoryContent: 'O EUI-64 converte um MAC Address de 48-bits em 64-bits adicionando "FFFE" no meio e invertendo o 7º bit para formar o ID de Interface IPv6.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Ativa o IPv6 globalmente no dispositivo.', expectedCommand: 'ipv6', hint: 'Usa ipv6', outputText: '' },
            { instruction: 'Entra na interface G0/0/1.', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Ativa o IPv6 localmente nesta interface.', expectedCommand: 'ipv6 enable', hint: 'Usa ipv6 enable', outputText: '' },
            { instruction: 'Atribui à interface um endereço Global Unicast (2001:DB8:1::/64) calculando automaticamente o Host ID através do MAC local com EUI-64.', expectedCommand: 'ipv6 address 2001:DB8:1:: 64 eui-64', hint: 'Usa ipv6 address <rede> 64 eui-64', outputText: '' },
            { instruction: 'Sai e verifica o IP gerado.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Abre o resumo de interfaces.', expectedCommand: 'display ipv6 interface brief', hint: 'Usa display ipv6 interface brief', outputText: 'GigabitEthernet0/0/1       up            2001:DB8:1::2E0:FCFF:FE11:2233/64' }
          ]
        },
        {
          title: 'Laboratório Médio: SLAAC e Roteamento Estático IPv6',
          theoryContent: 'A Autoconfiguração Sem Estado (SLAAC) permite aos PCs gerarem o seu IPv6 baseados nas mensagens Router Advertisement (RA) enviadas pelo router.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra na interface G0/0/1 (que age como Gateway da rede local).', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Força a interface a cancelar a supressão de mensagens RA (ou seja, PERMITIR envio de RAs para que os PCs possam fazer SLAAC).', expectedCommand: 'undo ipv6 nd ra halt', hint: 'Usa undo ipv6 nd ra halt', outputText: '' },
            { instruction: 'Sai da interface para o modo global.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Cria uma Rota Estática IPv6 Default para enviar tráfego desconhecido para o Router do ISP 2001:DB8:2::2.', expectedCommand: 'ipv6 route-static :: 0 2001:DB8:2::2', hint: 'A rota default em ipv6 é :: com prefixo 0', outputText: '' },
            { instruction: 'Cria uma Rota Estática IPv6 específica para a LAN remota 2001:DB8:3::/64 usando a interface G0/0/2.', expectedCommand: 'ipv6 route-static 2001:DB8:3:: 64 GigabitEthernet0/0/2', hint: 'Usa ipv6 route-static <rede> <prefixo> <interface>', outputText: '' },
            { instruction: 'Verifica a tabela de roteamento IPv6.', expectedCommand: 'display ipv6 routing-table', hint: 'Usa display ipv6 routing-table', outputText: 'Routing Table : Public\n         Destinations : 5        Routes : 5\n\n Destination  : ::                              PrefixLength : 0\n NextHop      : 2001:DB8:2::2                   Preference   : 60' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Link-Local e ICMPv6 (NDP)',
          theoryContent: 'O IPv6 não usa ARP! Utiliza o Neighbor Discovery Protocol (NDP), que depende de mensagens ICMPv6 e endereços Multicast Solicitados.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra na interface LoopBack0.', expectedCommand: 'interface LoopBack0', hint: 'Entra na interface', outputText: '[Huawei-LoopBack0]' },
            { instruction: 'Ativa IPv6.', expectedCommand: 'ipv6 enable', hint: 'Usa ipv6 enable', outputText: '' },
            { instruction: 'Gera automaticamente (auto link-local) um endereço fe80 para esta interface.', expectedCommand: 'ipv6 address auto link-local', hint: 'Usa ipv6 address auto link-local', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Visualiza a tabela de vizinhos IPv6 (O equivalente à tabela ARP do IPv4).', expectedCommand: 'display ipv6 neighbors', hint: 'Usa display ipv6 neighbors', outputText: 'IPv6 Address                  MAC Address    VID  Interface           State\n2001:DB8:1::10                AABB-CCDD-EEFF 1    GE0/0/1             STALE' },
            { instruction: 'Ping para um IP Link-Local (fe80::1) noutra interface. Ao pingar IPs Link-Local, devemos especificar a interface de saída, pois o prefixo fe80::/10 existe em todas as LANs.', expectedCommand: 'ping ipv6 -i GigabitEthernet0/0/1 fe80::1', hint: 'Usa ping ipv6 -i <interface> <ip>', outputText: 'Reply from FE80::1\nbytes=56 Sequence=1 ttl=255 time=1 ms' }
          ]
        }
      ],
      quizzes: [
        q('No IPv6, não existe o tipo de pacote Broadcast. Quais são os 3 tipos base de endereçamento?', 'Unicast, Multicast e Anycast', 'Unicast, Broadcast e Multicast', 'Loopback, Unicast e Broadcast', 'Broadcast, Anycast e Link-local'),
        q('Qual é o protocolo substituto direto do ARP no IPv6 para resolução de endereços L2?', 'NDP (Neighbor Discovery Protocol) usando ICMPv6 (NS e NA).', 'DHCPv6', 'ARPv6', 'OSPFv3'),
        q('O que define um endereço "Link-Local" no IPv6, e qual o seu prefixo fixo?', 'É um IP válido e roteável apenas dentro do mesmo domínio de colisão/L2, não passando routers. O seu prefixo é FE80::/10.', 'É um IP público para aceder à Internet. Prefixo 2000::/3.', 'É o equivalente a 127.0.0.1 em IPv4. Prefixo ::1/128.', 'É usado para Multicast. Prefixo FF00::/8.'),
        q('No formato EUI-64 de IPv6, um endereço MAC "00:E0:FC:11:22:33" é convertido alterando o 7º bit de 00 para 02 e injetando algo ao meio. O que é inserido no meio?', 'FFFE (Ficando 02:E0:FC:FF:FE:11:22:33 como ID da Interface).', '0000', '1111', 'FFFF'),
        q('No SLAAC (Stateless Address Autoconfiguration), como um PC com Windows descobre o Prefixo de Rede da sua LAN IPv6 para poder formular um Global Unicast?', 'Enviando um Router Solicitation (RS) e recebendo um Router Advertisement (RA) ICMPv6 contendo o Prefixo global.', 'Procurando num Servidor DHCPv6.', 'Perguntando via ARP.', 'Adivinhando com base no MAC do switch.'),
        q('Se tens o IP IPv6 "2001:0DB8:0000:0000:0000:0000:1428:57ab", qual a sua forma perfeitamente comprimida (zero-compression)?', '2001:DB8::1428:57ab', '2001:DB8::1428:57ab::', '2001::DB8::1428:57ab', '2001:DB8:0:0:0:0:1428:57ab'),
        q('Quantos zeros contínuos podes comprimir usando o "::" num único endereço IPv6?', 'Apenas uma sequência de 16-bits nulos ou mais pode ser comprimida por "::" UMA ÚNICA VEZ em todo o endereço.', 'Podes usar "::" quantas vezes quiseres no mesmo endereço.', 'Apenas dois blocos de 16-bits.', 'Apenas o primeiro bloco.'),
        q('O que é o IPv6 Anycast?', 'Um IP que pode estar atribuído a vários servidores (ex: DNS). O pacote viaja apenas para o servidor roteavelmente mais próximo de quem o pediu.', 'Um IP usado para envio simultâneo e em espelho para TODOS os computadores da LAN.', 'O mesmo que Broadcast.', 'O nome dado a redes Wi-Fi públicas sem IPv6.'),
        q('Para criar uma Rota Estática IPv6 na Huawei que sirva de Default Gateway, a sintaxe correta é:', 'ipv6 route-static :: 0 <next-hop-ip>', 'ip route ::0 0 <next-hop>', 'ipv6 route 0.0.0.0 :: <next-hop>', 'ipv6 default-route <next-hop>'),
        q('No OSPFv3 (A versão do OSPF para IPv6), como é que as adjacências (relações de vizinhança) são formadas e estabelecidas entre Routers no mesmo segmento físico?', 'As mensagens Hello são enviadas utilizando diretamente os endereços Link-Local das interfaces físicas e o endereço multicast FF02::5.', 'As mensagens usam os endereços Global Unicast fornecidos pelo provedor.', 'O OSPFv3 não necessita de pacotes Hello, corre sobre BGP.', 'O OSPFv3 baseia-se em UDP na porta 520, como o RIP.')
      ]
    },
    {
      title: 'WLAN e SDN (Software-Defined Networking)',
      description: 'Conceitos Teóricos HCIA sobre Redes Wireless Enterprise e Arquiteturas Programáveis.',
      labs: [
        {
          title: 'Laboratório Iniciante: Configurações Básicas SDN',
          theoryContent: 'As arquiteturas SDN baseiam-se na separação do plano de Controlo e Dados. As interações dão-se via Northbound e Southbound APIs.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Verifica o estado do serviço Netconf (Southbound API comum usada em SDN).', expectedCommand: 'display netconf configuration', hint: 'Usa display netconf configuration', outputText: 'NETCONF is disabled.' },
            { instruction: 'Ativa o Netconf (para ligar ao iMaster NCE da Huawei).', expectedCommand: 'snetconf server enable', hint: 'Usa snetconf server enable', outputText: '' },
            { instruction: 'Configura uma conta SSH necessária para o SDN Controller comunicar.', expectedCommand: 'ssh user sdn_admin authentication-type password', hint: 'Usa ssh user <nome> authentication-type password', outputText: '' },
            { instruction: 'Sai e grava as alterações.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        },
        {
          title: 'Laboratório Médio: SNMPv3 (Simple Network Management Protocol)',
          theoryContent: 'SNMP é a forma tradicional de gerir infraestrutura (antecessora de Telemetry e Netconf/YANG). O SNMPv3 suporta Criptografia (Privacy) e Autenticação.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Ativa o serviço SNMP, definindo explicitamente que a versão suportada será a V3.', expectedCommand: 'snmp-agent sys-info version v3', hint: 'Usa snmp-agent sys-info version v3', outputText: '' },
            { instruction: 'Configura o SNMP Group chamado "NMS_Grupo" usando autenticação e privacidade (privacy).', expectedCommand: 'snmp-agent group v3 NMS_Grupo privacy', hint: 'Usa snmp-agent group v3 NMS_Grupo privacy', outputText: '' },
            { instruction: 'Cria o utilizador SNMP "nms_admin" dentro do grupo "NMS_Grupo".', expectedCommand: 'snmp-agent usm-user v3 nms_admin NMS_Grupo', hint: 'Usa snmp-agent usm-user v3 <user> <grupo>', outputText: '' },
            { instruction: 'Aplica a password de autenticação SHA (ex: AuthPass1) ao utilizador.', expectedCommand: 'snmp-agent usm-user v3 nms_admin authentication-mode sha AuthPass1', hint: 'Usa snmp-agent usm-user v3 nms_admin authentication-mode sha AuthPass1', outputText: '' },
            { instruction: 'Aplica a password de encriptação AES256 (ex: PrivPass2) ao mesmo utilizador.', expectedCommand: 'snmp-agent usm-user v3 nms_admin privacy-mode aes256 PrivPass2', hint: 'Usa snmp-agent usm-user v3 nms_admin privacy-mode aes256 PrivPass2', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: AP e WAC (Wireless Access Controller)',
          theoryContent: 'Numa WLAN Enterprise centralizada, os FIT APs comunicam com o WAC via CAPWAP. O Access Controller é quem gera e gere os SSIDs (Redes Wi-Fi).',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra na configuração global WLAN (Wireless LAN).', expectedCommand: 'wlan', hint: 'Usa apenas wlan', outputText: '[Huawei-wlan-view]' },
            { instruction: 'Configura a interface "Source" para a criação dos túneis CAPWAP que vão comunicar com os APs (Ex: VLAN 100, IP 192.168.100.1).', expectedCommand: 'capwap source interface Vlanif 100', hint: 'Usa capwap source interface Vlanif 100', outputText: '' },
            { instruction: 'Cria um grupo para organizar os APs (ap-group), por exemplo "Grupo_Escritorio".', expectedCommand: 'ap-group name Grupo_Escritorio', hint: 'Usa ap-group name Grupo_Escritorio', outputText: '[Huawei-wlan-ap-group-Grupo_Escritorio]' },
            { instruction: 'Sai do grupo de APs.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei-wlan-view]' },
            { instruction: 'Cria o perfil de segurança Wi-Fi, número 1, chamado "Sec_WPA2".', expectedCommand: 'security-profile name Sec_WPA2', hint: 'Usa security-profile name Sec_WPA2', outputText: '[Huawei-wlan-sec-prof-Sec_WPA2]' },
            { instruction: 'Configura o modo de segurança para WPA2-PSK em modo AES com password "WiFi1234!".', expectedCommand: 'security wpa2 psk pass-phrase WiFi1234! aes', hint: 'Usa security wpa2 psk pass-phrase WiFi1234! aes', outputText: '' },
            { instruction: 'Sai da WLAN e do system-view.', expectedCommand: 'quit\nquit', hint: 'Escreve quit duas vezes', outputText: '<Huawei>' }
          ]
        }
      ],
      quizzes: [
        q('Qual das seguintes tecnologias de Redes de Campus permite separar um grande switch/router de núcleo na nuvem (SDN Controller) de dezenas de switches burros (Access Switches)?', 'Fabric Architecture gerida por iMaster NCE-Campus.', 'Arquitetura RSTP clássica.', 'Sub-redes IPv4 simples.', 'OSPF Area 0.'),
        q('Numa arquitetura WLAN FIT AP gerida por Access Controller (AC), o que é que viaja efetivamente por dentro do túnel de controlo CAPWAP?', 'Comandos de gestão centralizada do AC para o AP (Mudar canais de rádio, potência, novas SSIDs, atualizar Firmware).', 'Os dados de download em massa de vídeos do utilizador do telemóvel para a Internet de forma obrigatória.', 'Pacotes ARP do PC do administrador do Active Directory.', 'Mensagens de estado do OSPF da Backbone.'),
        q('Qual interface (Interface API) permite que o Administrador escreva scripts de Python no seu computador, ou use ferramentas como o Postman, para mandar criar 10 VLANs automáticas no SDN Controller?', 'Northbound API (Restful / API Norte).', 'Southbound API (Netconf/OpenFlow / API Sul).', 'East-West API (API Lateral).', 'CLI do switch físico (Console).'),
        q('Qual destas afirmações sobre Wi-Fi 6 (802.11ax) é correta?', 'Usa OFDMA e MU-MIMO para entregar maior rendimento por utilizador em ambientes de densidade extrema e menos latência.', 'Usa apenas a frequência 5GHz bloqueando 2.4GHz.', 'Reduz drasticamente a velocidade mas gasta menos bateria no telemóvel.', 'É exatamente igual ao Wi-Fi 5 mas exige encriptação WPA3 obrigatoriamente.'),
        q('Para que serve o YANG?', 'É uma linguagem de modelação de dados padrão usada extensivamente para construir schemas de configurações e operações entregues através do protocolo NETCONF.', 'É o novo nome comercial da linha de firewalls Huawei.', 'É uma linguagem de programação usada para criar vírus web.', 'Um protocolo de roteamento intra-área superior ao IS-IS.'),
        q('Na teoria de QoS (Quality of Service), se um Router está a congestionar numa porta de saída e precisas garantir que o Tráfego de Voz (VOIP) viaja primeiro do que downloads HTTP, que técnica aplicas?', 'Congestion Management aplicando Priority Queuing (PQ).', 'Traffic Policing.', 'Congestion Avoidance (WRED).', 'Traffic Shaping.'),
        q('Um FIT AP (Thin AP) pode trabalhar e fornecer Wi-Fi perfeitamente sem nunca ter contacto com o seu Wireless Access Controller (WAC)?', 'Não. Os FIT APs carecem das funções lógicas de controlo central, precisando do AC e da ligação CAPWAP para funcionar e carregar a configuração correta.', 'Sim, possuem uma memória NVRAM com configurações próprias infalíveis.', 'Sim, podem substituir o WAC usando BGP.', 'Depende da marca do cabo de rede.'),
        q('Um protocolo Southbound na arquitetura SDN, como o OpenFlow, permite que:', 'O SDN Controller (Plano de Controlo) escreva as tabelas de fluxo e regras de encaminhamento (Flow Tables) diretamente nos Switches físicos (Plano de Dados).', 'Os utilizadores acedam à Internet via Wi-Fi grátis.', 'Os firewalls decifrem ficheiros .zip maliciosos.', 'Os administradores enviem emails pelo router.'),
        q('O que acontece na técnica de "Traffic Policing" ao gerir tráfego no Huawei VRP?', 'O tráfego que ultrapassar os limites da taxa acordada (CIR - Committed Information Rate) é descartado imediatamente de forma brusca.', 'O tráfego que excede é atrasado num buffer RAM para sair de forma suave ao longo do tempo (Isto é Traffic Shaping).', 'A prioridade do pacote é aumentada para forçar a entrega.', 'O tráfego é reencaminhado por um roteador de backup.'),
        q('No SNMP, o que é a MIB (Management Information Base)?', 'Uma estrutura de árvore virtual baseada em Object Identifiers (OIDs) padronizada que descreve todas as informações, estatísticas de portas e configs de um equipamento que o NMS (Servidor SNMP) pode ler ou alterar.', 'Uma base de dados relacional SQL do servidor DHCP.', 'A tabela de MACs bloqueados pelo Port Security.', 'O canal de comunicação para transferência de ficheiros SNMP.')
      ]
    }
  ]
}
