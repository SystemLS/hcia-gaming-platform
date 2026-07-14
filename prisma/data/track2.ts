import { TrackData, q } from './types'

export const track2: TrackData = {
  title: 'Tecnologia Ethernet e Switching',
  slug: 'ethernet-switching',
  description: 'Domínio de broadcast, VLANs, STP e agregação de links.',
  color: 'var(--green)',
  modules: [
    {
      title: 'Fundamentos de Ethernet e Comutação',
      description: 'Como os switches processam frames, tabela MAC e duplex.',
      labs: [
        {
          title: 'Laboratório Iniciante: Configuração de Duplex e Velocidade',
          theoryContent: 'As interfaces Ethernet suportam autonegociação, mas em certos cenários precisamos de forçar a velocidade e o duplex.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à interface GigabitEthernet0/0/1.', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Usa interface', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Desativa a autonegociação.', expectedCommand: 'undo negotiation auto', hint: 'Usa undo negotiation auto', outputText: '' },
            { instruction: 'Força o modo Full Duplex.', expectedCommand: 'duplex full', hint: 'Usa duplex full', outputText: '' },
            { instruction: 'Força a velocidade para 100 Mbps.', expectedCommand: 'speed 100', hint: 'Usa speed 100', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio: Gestão da Tabela MAC',
          theoryContent: 'Os switches aprendem o MAC de origem e encaminham pelo MAC de destino. Podemos configurar tempos de envelhecimento (aging-time).',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Altera o tempo de envelhecimento dinâmico dos MACs para 300 segundos.', expectedCommand: 'mac-address aging-time 300', hint: 'Usa mac-address aging-time 300', outputText: '' },
            { instruction: 'Verifica o aging-time configurado.', expectedCommand: 'display mac-address aging-time', hint: 'Usa display mac-address aging-time', outputText: 'Aging time: 300 seconds' },
            { instruction: 'Acede à interface G0/0/2.', expectedCommand: 'interface GigabitEthernet0/0/2', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/2]' },
            { instruction: 'Desativa a aprendizagem de MACs nesta interface.', expectedCommand: 'undo mac-address learning', hint: 'Usa undo mac-address learning', outputText: '' },
            { instruction: 'Adiciona um MAC blackhole (bloqueado) para aaaa-bbbb-cccc na VLAN 1.', expectedCommand: 'mac-address blackhole aaaa-bbbb-cccc vlan 1', hint: 'Usa mac-address blackhole <mac> vlan 1', outputText: '' },
            { instruction: 'Sai para a vista de sistema.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Verifica as entradas do tipo blackhole.', expectedCommand: 'display mac-address blackhole', hint: 'Usa display mac-address blackhole', outputText: 'MAC Address VLAN/VSI/BD Port Type\naaaa-bbbb-cccc 1/-/- - blackhole' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Port Security (Segurança de Porta)',
          theoryContent: 'Port Security limita a quantidade de MACs que uma porta pode aprender e protege contra ataques CAM Table Overflow.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à interface G0/0/3.', expectedCommand: 'interface GigabitEthernet0/0/3', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/3]' },
            { instruction: 'Ativa o port-security na interface.', expectedCommand: 'port-security enable', hint: 'Usa port-security enable', outputText: '' },
            { instruction: 'Limita o máximo de MACs aprendidos para 2.', expectedCommand: 'port-security max-mac-num 2', hint: 'Usa port-security max-mac-num 2', outputText: '' },
            { instruction: 'Define a ação de violação como restrição (restrict).', expectedCommand: 'port-security protect-action restrict', hint: 'Usa port-security protect-action restrict', outputText: '' },
            { instruction: 'Configura o MAC aaaa-bbbb-1111 como Sticky MAC.', expectedCommand: 'port-security mac-address sticky aaaa-bbbb-1111 vlan 1', hint: 'Usa port-security mac-address sticky', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Mostra a configuração de port-security.', expectedCommand: 'display port-security', hint: 'Usa display port-security', outputText: 'Equipment port-security is disabled\n...' }
          ]
        }
      ],
      quizzes: [
        q('Como um switch L2 constrói a sua tabela MAC?', 'Aprende os MACs de origem dos frames recebidos.', 'Aprende os MACs de destino dos frames recebidos.', 'Requer configuração manual de todos os MACs.', 'Através de mensagens OSPF.'),
        q('O que acontece se um switch recebe um frame cujo MAC de destino não está na sua tabela MAC?', 'Faz flooding (envia por todas as portas, exceto a que recebeu).', 'Descarta o frame imediatamente.', 'Guarda na memória até descobrir o destino.', 'Envia para o Router Padrão (Gateway).'),
        q('Qual é a diferença entre as ações de violação Protect e Restrict no Port Security?', 'Restrict gera logs (SNMP trap), Protect descarta em silêncio.', 'Protect desliga a interface (err-disable), Restrict não.', 'Ambas desligam a interface.', 'Nenhuma das anteriores.'),
        q('Qual é o tamanho mínimo de um Frame Ethernet (excluindo Preamble)?', '64 bytes', '1518 bytes', '32 bytes', '128 bytes'),
        q('O que é o CSMA/CD?', 'Um protocolo de acesso ao meio usado para detetar e reagir a colisões em half-duplex.', 'Um protocolo de encriptação Wi-Fi.', 'Um padrão para criar VLANs.', 'Um algoritmo de roteamento.'),
        q('Qual dos endereços MAC abaixo é um endereço de Broadcast?', 'FFFF-FFFF-FFFF', '0000-0000-0000', '0100-5E00-0001', 'AAAA-BBBB-CCCC'),
        q('Se forçares "duplex full" num lado da ligação e o outro lado estiver em "autonegociação", o que acontece normalmente?', 'O outro lado cai para half-duplex, gerando colisões.', 'Ambos negoceiam full-duplex perfeitamente.', 'A ligação desliga fisicamente (down).', 'A velocidade é duplicada.'),
        q('No VRP, qual o tempo de envelhecimento (aging-time) padrão das entradas dinâmicas na tabela MAC?', '300 segundos (5 minutos)', '60 segundos', '1 hora', 'Nunca expira'),
        q('Que comando desativa temporariamente uma porta no VRP?', 'shutdown', 'disable', 'off', 'port down'),
        q('O que caracteriza um MAC do tipo "Sticky"?', 'É aprendido dinamicamente mas guardado na configuração como estático.', 'É um MAC de um servidor web.', 'Expira em 30 segundos.', 'É rejeitado pelo switch.')
      ]
    },
    {
      title: 'Redes VLAN e Trunk',
      description: 'Isolamento de domínios de broadcast, modos Access, Trunk e Hybrid.',
      labs: [
        {
          title: 'Laboratório Iniciante: Criação e Associação de VLANs',
          theoryContent: 'As VLANs dividem os utilizadores em LANs lógicas. Portas Access só transportam 1 VLAN sem Tag.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria a VLAN 100.', expectedCommand: 'vlan 100', hint: 'Usa vlan 100', outputText: '[Huawei-vlan100]' },
            { instruction: 'Dá-lhe o nome RH.', expectedCommand: 'name RH', hint: 'Usa name RH', outputText: '' },
            { instruction: 'Sai da VLAN.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Acede à interface G0/0/1.', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Coloca-a em modo Access.', expectedCommand: 'port link-type access', hint: 'Usa port link-type access', outputText: '' },
            { instruction: 'Associa a porta à VLAN 100.', expectedCommand: 'port default vlan 100', hint: 'Usa port default vlan 100', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio: Portas Trunk e Passagem de Múltiplas VLANs',
          theoryContent: 'Portas Trunk inserem a tag 802.1Q no frame Ethernet. São usadas entre switches.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Cria as VLANs 10, 20 e 30 em lote.', expectedCommand: 'vlan batch 10 20 30', hint: 'Usa vlan batch 10 20 30', outputText: 'Info: This operation may take a few seconds...done.' },
            { instruction: 'Acede à interface G0/0/24.', expectedCommand: 'interface GigabitEthernet0/0/24', hint: 'Entra na porta uplinking', outputText: '[Huawei-GigabitEthernet0/0/24]' },
            { instruction: 'Define o modo para Trunk.', expectedCommand: 'port link-type trunk', hint: 'Usa port link-type trunk', outputText: '' },
            { instruction: 'Permite a passagem das VLANs 10, 20 e 30.', expectedCommand: 'port trunk allow-pass vlan 10 20 30', hint: 'Usa port trunk allow-pass vlan 10 20 30', outputText: '' },
            { instruction: 'Altera o PVID (Native VLAN) do Trunk para a VLAN 10.', expectedCommand: 'port trunk pvid vlan 10', hint: 'Usa port trunk pvid vlan 10', outputText: '' },
            { instruction: 'Sai para o modo global.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Verifica as configurações de VLAN e Trunk.', expectedCommand: 'display port vlan', hint: 'Usa display port vlan', outputText: 'Port Link Type PVID Trunk VLAN List\nGE0/0/24 trunk 10 1,10,20,30' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Interfaces Hybrid e PVID',
          theoryContent: 'Na Huawei, as portas são Hybrid por defeito. Uma porta Hybrid pode transportar múltiplas VLANs com ou sem Tag.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Acede à interface G0/0/2.', expectedCommand: 'interface GigabitEthernet0/0/2', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/2]' },
            { instruction: 'Define o modo para Hybrid (opcional, pois é padrão, mas escreve para garantir).', expectedCommand: 'port link-type hybrid', hint: 'Usa port link-type hybrid', outputText: '' },
            { instruction: 'Define o PVID da porta como VLAN 20.', expectedCommand: 'port hybrid pvid vlan 20', hint: 'Usa port hybrid pvid vlan 20', outputText: '' },
            { instruction: 'Configura a porta para enviar a VLAN 20 sem Tag (untagged) para os PCs.', expectedCommand: 'port hybrid untagged vlan 20', hint: 'Usa port hybrid untagged vlan 20', outputText: '' },
            { instruction: 'Configura a porta para permitir a passagem da VLAN 30 de forma transparente (tagged).', expectedCommand: 'port hybrid tagged vlan 30', hint: 'Usa port hybrid tagged vlan 30', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        }
      ],
      quizzes: [
        q('Qual padrão IEEE define o formato de frame (Tag) das VLANs?', '802.1Q', '802.11', '802.3ad', '802.1D'),
        q('Quantos bytes adiciona a Tag 802.1Q ao frame Ethernet?', '4 bytes', '8 bytes', '2 bytes', '12 bytes'),
        q('O campo VLAN ID na tag 802.1Q tem 12 bits. Qual é o intervalo de VLANs válidas possíveis?', '0 a 4095', '1 a 1024', '0 a 65535', '1 a 255'),
        q('Por padrão, a que VLAN pertencem todas as interfaces num switch Huawei acabado de ligar?', 'VLAN 1', 'VLAN 0', 'VLAN 100', 'A Nenhuma'),
        q('Uma porta em modo Access ao receber um frame sem Tag, o que faz?', 'Adiciona-lhe uma Tag correspondente ao seu PVID (VLAN configurada).', 'Descarta o frame.', 'Envia-o com a Tag de broadcast.', 'Encaminha para a porta Trunk.'),
        q('O que acontece se uma porta Trunk com PVID 10 receber um frame COM a Tag da VLAN 10?', 'Pode descartar ou repassar sem tag no retorno, porque o tráfego da Native VLAN deve ser Untagged (depende da conf, mas a tag em nativo é muitas vezes não processada bem).', 'Faz routing para a VLAN 20.', 'Duplica a Tag (Q-in-Q).', 'Gera um loop de rede.'),
        q('Na Huawei, qual o modo de porta (link-type) predefinido nos switches?', 'Hybrid', 'Access', 'Trunk', 'Dot1q-tunnel'),
        q('Qual comando cria as VLANs 5, 6 e 7 de uma só vez?', 'vlan batch 5 to 7', 'vlan add 5,6,7', 'vlan multiple 5-7', 'create vlans 5 6 7'),
        q('Qual a diferença entre "port trunk allow-pass vlan 10" e "port hybrid tagged vlan 10"?', 'Não há diferença no efeito do tráfego enviado: ambos enviam a VLAN 10 com Tag.', 'O Trunk remove a Tag, o Hybrid adiciona.', 'O Trunk é só para fibra, o Hybrid é para cobre.', 'O Hybrid não suporta PVID.'),
        q('Que comando é usado para verificar rapidamente o estado das VLANs criadas num dispositivo?', 'display vlan', 'show vlans brief', 'display interfaces trunk', 'display 802.1q')
      ]
    },
    {
      title: 'Spanning Tree Protocol (STP)',
      description: 'Como evitar loops na camada 2 (STP, RSTP e MSTP).',
      labs: [
        {
          title: 'Laboratório Iniciante: Ativação do STP e Modos',
          theoryContent: 'O STP bloqueia portas redundantes para evitar tempestades de broadcast.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Verifica o modo atual do STP.', expectedCommand: 'display stp', hint: 'Usa display stp', outputText: '-------[CIST Global Info][Mode MSTP]-------' },
            { instruction: 'Muda o modo global de STP para RSTP (Rapid STP).', expectedCommand: 'stp mode rstp', hint: 'Usa stp mode rstp', outputText: '' },
            { instruction: 'Desativa o STP para testar um cenário (Cuidado em produção!).', expectedCommand: 'stp disable', hint: 'Usa stp disable', outputText: 'Warning: The global STP state will be changed.' },
            { instruction: 'Volta a ativar o STP.', expectedCommand: 'stp enable', hint: 'Usa stp enable', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio: Manipulação de Root Bridge e Custos',
          theoryContent: 'O Switch com menor Bridge ID (Priority + MAC) torna-se a Root Bridge. Menor prioridade ganha.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Força este switch a ser o Root Bridge primário.', expectedCommand: 'stp root primary', hint: 'Usa stp root primary', outputText: '' },
            { instruction: 'Em alternativa, podemos configurar a prioridade manualmente para 4096. Faz isso.', expectedCommand: 'stp priority 4096', hint: 'Usa stp priority 4096', outputText: '' },
            { instruction: 'Acede à interface G0/0/1.', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Aumenta artificialmente o custo (cost) da porta para 20000 para forçá-la a ser bloqueada.', expectedCommand: 'stp cost 20000', hint: 'Usa stp cost 20000', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Verifica o estado das portas no STP.', expectedCommand: 'display stp brief', hint: 'Usa display stp brief', outputText: 'PORT NAME ROLE STP STATE PROTECTION\nGE0/0/1 ALTE DISCARDING NONE' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Proteções RSTP e Edge Port',
          theoryContent: 'As portas ligadas a PCs (Edge Ports) não devem passar pelos estados de Listening/Learning para acelerar a rede e evitar BPDUs.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à interface G0/0/2 (ligada a um PC).', expectedCommand: 'interface GigabitEthernet0/0/2', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/2]' },
            { instruction: 'Configura a porta como Edge Port.', expectedCommand: 'stp edged-port enable', hint: 'Usa stp edged-port enable', outputText: '' },
            { instruction: 'Sai para a vista de sistema.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Ativa a proteção de BPDU globalmente (desliga a porta se um BPDU for recebido numa Edge Port).', expectedCommand: 'stp bpdu-protection', hint: 'Usa stp bpdu-protection', outputText: '' },
            { instruction: 'Acede à interface de uplink G0/0/24.', expectedCommand: 'interface GigabitEthernet0/0/24', hint: 'Entra na interface G0/0/24', outputText: '[Huawei-GigabitEthernet0/0/24]' },
            { instruction: 'Ativa a proteção Root para evitar que um novo switch roube o papel de Root.', expectedCommand: 'stp root-protection', hint: 'Usa stp root-protection', outputText: '' },
            { instruction: 'Sai para a vista global.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        }
      ],
      quizzes: [
        q('Qual é o protocolo IEEE para o Rapid Spanning Tree Protocol (RSTP)?', '802.1w', '802.1D', '802.1s', '802.1Q'),
        q('Quais são as três variáveis que formam o Bridge ID no STP?', 'Prioridade, System ID Extension (VLAN), MAC Address', 'Endereço IP, Sub-rede, Gateway', 'Velocidade da Porta, Custo, MAC Address', 'VLAN ID, PVID, MAC Address'),
        q('No STP tradicional (802.1D), quanto tempo demora tipicamente uma porta a transitar de Blocking para Forwarding (Max Age + 2x Forward Delay)?', '50 segundos', '15 segundos', '30 segundos', '2 segundos'),
        q('Numa rede RSTP, que papel (role) tem a porta alternativa que oferece um caminho secundário para a Root Bridge?', 'Alternate Port', 'Backup Port', 'Designated Port', 'Root Port'),
        q('O que acontece quando ativas o "stp bpdu-protection" e uma Edge Port recebe um pacote BPDU?', 'A porta é colocada no estado Error-Down (bloqueada).', 'A porta passa a ser uma Trunk.', 'O BPDU é reencaminhado pelo router.', 'Nada, o BPDU é ignorado e a porta continua a funcionar.'),
        q('Qual dos estados de porta NÃO existe no RSTP (apenas existia no STP clássico)?', 'Listening', 'Learning', 'Forwarding', 'Discarding'),
        q('Por defeito, qual é a Bridge Priority de um switch Huawei?', '32768', '4096', '0', '65535'),
        q('Como um switch determina a Root Port (Porta Raiz)?', 'A porta com o menor custo (Root Path Cost) para atingir a Root Bridge.', 'A porta com o maior endereço MAC.', 'A primeira porta física (G0/0/1).', 'A porta com a maior largura de banda apenas.'),
        q('O que resolve o protocolo MSTP (802.1s) face ao RSTP?', 'Mapeia múltiplas VLANs em instâncias STP independentes, permitindo balanceamento de carga.', 'Substitui os endereços MAC por endereços IP no cálculo do Root.', 'Desliga o STP automaticamente quando não há loops.', 'Cria túneis VPN sobre a camada 2.'),
        q('Se dois switches têm o mesmo Bridge Priority (32768), como é eleito o Root Bridge?', 'O switch com o menor endereço MAC.', 'O switch com o maior endereço MAC.', 'O switch que ligar primeiro.', 'Não há eleição, a rede fica bloqueada.')
      ]
    },
    {
      title: 'Agregação de Links (Eth-Trunk)',
      description: 'Como juntar várias interfaces físicas num único link lógico usando LACP.',
      labs: [
        {
          title: 'Laboratório Iniciante: Eth-Trunk Manual',
          theoryContent: 'O modo Load-Balance Manual não usa o protocolo LACP para negociação, liga as portas estaticamente.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria a interface lógica Eth-Trunk 10.', expectedCommand: 'interface Eth-Trunk 10', hint: 'Usa interface Eth-Trunk 10', outputText: '[Huawei-Eth-Trunk10]' },
            { instruction: 'Garante que o modo é manual.', expectedCommand: 'mode manual load-balance', hint: 'Usa mode manual load-balance', outputText: '' },
            { instruction: 'Adiciona a porta G0/0/1 a este trunk.', expectedCommand: 'trunkport GigabitEthernet0/0/1', hint: 'Usa trunkport <interface>', outputText: '' },
            { instruction: 'Adiciona a porta G0/0/2 a este trunk.', expectedCommand: 'trunkport GigabitEthernet0/0/2', hint: 'Usa trunkport <interface>', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio: Eth-Trunk LACP',
          theoryContent: 'LACP (Link Aggregation Control Protocol) permite negociar ativamente o link agragado.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede ao Eth-Trunk 20.', expectedCommand: 'interface Eth-Trunk 20', hint: 'Usa interface Eth-Trunk 20', outputText: '[Huawei-Eth-Trunk20]' },
            { instruction: 'Muda o modo para LACP Estático.', expectedCommand: 'mode lacp-static', hint: 'Usa mode lacp-static', outputText: '' },
            { instruction: 'Adiciona o bloco de portas de G0/0/3 a G0/0/4 simultaneamente.', expectedCommand: 'trunkport GigabitEthernet0/0/3 to 0/0/4', hint: 'Usa trunkport <interface> to <interface>', outputText: '' },
            { instruction: 'Sai do interface Eth-Trunk.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Define a prioridade LACP do sistema para 100 (para ser o Master/Actor).', expectedCommand: 'lacp priority 100', hint: 'Usa lacp priority 100', outputText: '' },
            { instruction: 'Verifica o estado LACP.', expectedCommand: 'display eth-trunk 20', hint: 'Usa display eth-trunk 20', outputText: 'Eth-Trunk20\'s state information is:\nLocal:\nLAG ID: 20   WorkingMode: STATIC' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Limites LACP e Balanceamento',
          theoryContent: 'Podes definir limites de ligações ativas e métodos de load-balancing em LACP.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Acede ao Eth-Trunk 20.', expectedCommand: 'interface Eth-Trunk 20', hint: 'Entra na interface', outputText: '[Huawei-Eth-Trunk20]' },
            { instruction: 'Define o número máximo de ligações ativas para 1 (a outra ficará em backup).', expectedCommand: 'max active-linknumber 1', hint: 'Usa max active-linknumber 1', outputText: '' },
            { instruction: 'Altera o critério de load-balance para Baseado em IP de Origem e Destino.', expectedCommand: 'load-balance src-dst-ip', hint: 'Usa load-balance src-dst-ip', outputText: '' },
            { instruction: 'Acede à porta membro G0/0/3 diretamente.', expectedCommand: 'interface GigabitEthernet0/0/3', hint: 'Usa interface', outputText: '[Huawei-GigabitEthernet0/0/3]' },
            { instruction: 'Aumenta a prioridade LACP da porta para 100 (portas com menor valor são escolhidas primeiro).', expectedCommand: 'lacp priority 100', hint: 'Usa lacp priority 100', outputText: '' },
            { instruction: 'Sai e verifica as ligações LACP.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        }
      ],
      quizzes: [
        q('O que permite a funcionalidade Link Aggregation (Eth-Trunk)?', 'Aumentar a largura de banda e fornecer redundância agrupando portas físicas.', 'Ativar OSPF sobre as portas.', 'Fazer com que o tráfego não passe pelos switches Core.', 'Converter ligações elétricas em óticas.'),
        q('Qual é o protocolo standard IEEE para o Link Aggregation Dinâmico?', 'IEEE 802.3ad (LACP)', 'IEEE 802.1w', 'IEEE 802.1Q', 'IEEE 802.11'),
        q('No modo LACP, como é escolhido o "Actor" ou dispositivo mestre da negociação?', 'O dispositivo com o valor de LACP System Priority mais baixo.', 'O dispositivo com mais portas disponíveis.', 'O dispositivo que enviar o primeiro pacote LACP.', 'O dispositivo com o IP mais alto.'),
        q('Se não for especificado nenhum algoritmo de load-balancing num Eth-Trunk na Huawei, qual é o padrão?', 'src-dst-mac (Baseado no MAC de origem e destino)', 'Round-Robin estrito', 'src-ip (Apenas IP de origem)', 'Random (Aleatório)'),
        q('É possível agregar portas GigabitEthernet com portas FastEthernet (100Mbps) no mesmo Eth-Trunk?', 'Não, as portas têm de ter a mesma velocidade, duplex e propriedades.', 'Sim, o LACP nivela tudo para 100Mbps.', 'Sim, apenas no modo load-balance manual.', 'Sim, desde que pertençam à mesma VLAN.'),
        q('O que significa ter uma porta com "LACP priority" mais baixa do que as outras no mesmo grupo (quando existe "max active-linknumber" configurado)?', 'Será preferida como link ativo, deixando as de maior prioridade em backup.', 'Será imediatamente bloqueada.', 'A porta transmitirá dados mais devagar.', 'O LACP não usa prioridade por porta, apenas por sistema.'),
        q('No VRP, quantas portas no máximo podem geralmente ser agrupadas num único Eth-Trunk (limite típico em switches S5700)?', '8 portas', '2 portas', '16 portas', 'Sem limite'),
        q('Se apagares a interface lógica Eth-Trunk, o que acontece às portas físicas membros?', 'Elas são libertadas e voltam a operar individualmente.', 'Elas são apagadas da configuração.', 'Ficam desligadas para sempre.', 'O switch reinicia.'),
        q('O pacote LACPDU é transmitido num intervalo padrão regular. Qual é um dos modos de velocidade de envio LACP?', 'Fast (1 segundo) ou Slow (30 segundos).', 'Turbo (0.1 segundos).', 'Manual (só acionado pelo utilizador).', 'Daily (1 vez por dia).'),
        q('No VRP, que modo se utiliza para não enviar pacotes LACP, usando apenas agregação estática baseada na configuração local?', 'mode manual load-balance', 'mode lacp-static', 'mode pagp', 'mode no-lacp')
      ]
    }
  ]
}
