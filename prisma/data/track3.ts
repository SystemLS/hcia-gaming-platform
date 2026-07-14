import { TrackData, q } from './types'

export const track3: TrackData = {
  title: 'Tecnologia IP e Roteamento',
  slug: 'ip-routing',
  description: 'Endereçamento IPv4, rotas estáticas e OSPF.',
  color: 'var(--purple)',
  modules: [
    {
      title: 'Endereçamento IPv4 e Roteamento Básico',
      description: 'Estrutura do pacote IPv4, máscaras de rede, VLSM e lógica de encaminhamento.',
      labs: [
        {
          title: 'Laboratório Iniciante: Configuração de Interfaces e IP',
          theoryContent: 'Para que um router reencaminhe pacotes, as suas interfaces têm de ter um endereço IP e estar operacionais.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à interface GigabitEthernet0/0/0.', expectedCommand: 'interface GigabitEthernet0/0/0', hint: 'Usa interface', outputText: '[Huawei-GigabitEthernet0/0/0]' },
            { instruction: 'Configura o endereço IPv4 10.0.0.1 com máscara de 24 bits.', expectedCommand: 'ip address 10.0.0.1 24', hint: 'Usa ip address 10.0.0.1 24', outputText: '' },
            { instruction: 'Garante que a interface está ligada.', expectedCommand: 'undo shutdown', hint: 'Usa undo shutdown', outputText: 'Info: Interface is up.' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        },
        {
          title: 'Laboratório Médio: Interfaces Virtuais e Gestão IP',
          theoryContent: 'Sub-interfaces são usadas em ambientes de Router-on-a-Stick (VLAN Routing).',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria a sub-interface G0/0/0.10.', expectedCommand: 'interface GigabitEthernet0/0/0.10', hint: 'Usa interface', outputText: '[Huawei-GigabitEthernet0/0/0.10]' },
            { instruction: 'Ativa a terminação da tag 802.1Q para a VLAN 10.', expectedCommand: 'dot1q termination vid 10', hint: 'Usa dot1q termination vid 10', outputText: '' },
            { instruction: 'Atribui o endereço IP 192.168.10.1 com máscara /24.', expectedCommand: 'ip address 192.168.10.1 24', hint: 'Usa ip address', outputText: '' },
            { instruction: 'Permite a resposta a pedidos ARP de broadcast (arp broadcast enable).', expectedCommand: 'arp broadcast enable', hint: 'Usa arp broadcast enable', outputText: '' },
            { instruction: 'Cria a sub-interface G0/0/0.20.', expectedCommand: 'interface GigabitEthernet0/0/0.20', hint: 'Usa interface', outputText: '[Huawei-GigabitEthernet0/0/0.20]' },
            { instruction: 'Ativa a terminação 802.1Q para VLAN 20.', expectedCommand: 'dot1q termination vid 20', hint: 'Usa dot1q termination vid 20', outputText: '' },
            { instruction: 'Atribui IP 192.168.20.1/24.', expectedCommand: 'ip address 192.168.20.1 24', hint: 'Usa ip address', outputText: '' },
            { instruction: 'Ativa arp broadcast.', expectedCommand: 'arp broadcast enable', hint: 'Usa arp broadcast enable', outputText: '' },
            { instruction: 'Verifica o estado das interfaces.', expectedCommand: 'display ip interface brief', hint: 'Usa display ip interface brief', outputText: 'Interface IP Address/Mask Physical Protocol\nGE0/0/0.10 192.168.10.1/24 up up' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Tabela de Roteamento e FIB',
          theoryContent: 'O FIB (Forwarding Information Base) é derivado da Routing Table e usado para o encaminhamento rápido no hardware.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Visualiza a tabela de roteamento completa.', expectedCommand: 'display ip routing-table', hint: 'Usa display ip routing-table', outputText: 'Routing Tables: Public\nDestinations : 5 Routes : 5' },
            { instruction: 'Consulta a rota ativa para o IP de destino específico 192.168.10.50.', expectedCommand: 'display ip routing-table 192.168.10.50', hint: 'Usa display ip routing-table <ip>', outputText: 'Routing Table : Public\nSummary Count : 1\nDestination/Mask Proto Pre Cost Flags NextHop Interface\n192.168.10.0/24 Direct 0 0 D 192.168.10.1 GigabitEthernet0/0/0.10' },
            { instruction: 'Visualiza a tabela FIB real do router.', expectedCommand: 'display fib', hint: 'Usa display fib', outputText: 'FIB Table:\n Total number of Routes : 5' },
            { instruction: 'Testa a conectividade com o seu próprio IP 192.168.10.1.', expectedCommand: 'ping 192.168.10.1', hint: 'Usa ping', outputText: 'Reply from 192.168.10.1: bytes=56 Sequence=1 ttl=255 time=1 ms' },
            { instruction: 'Visualiza a tabela ARP para ver que MACs estão associados.', expectedCommand: 'display arp', hint: 'Usa display arp', outputText: 'IP ADDRESS MAC ADDRESS EXPIRE(M) TYPE INTERFACE' },
            { instruction: 'Verifica se há erros de encaminhamento globais.', expectedCommand: 'display ip statistics', hint: 'Usa display ip statistics', outputText: 'IP statistics:\n  Forwarding: 0' }
          ]
        }
      ],
      quizzes: [
        q('Quantos bits tem um endereço IPv4?', '32 bits', '128 bits', '64 bits', '48 bits'),
        q('Qual destas opções é um IP de classe C privado válido?', '192.168.1.5', '10.0.0.1', '172.16.0.1', '192.168.1.256'),
        q('Qual é o endereço de broadcast da rede 192.168.1.0/24?', '192.168.1.255', '192.168.1.0', '192.168.1.1', '255.255.255.255'),
        q('Quantos IPs host úteis tem uma sub-rede /24?', '254', '256', '128', '255'),
        q('Para que serve o "arp broadcast enable" numa sub-interface na Huawei?', 'Para permitir que a sub-interface responda e encaminhe mensagens ARP de broadcast, necessárias no Router-on-a-Stick.', 'Para bloquear ataques de ARP Spoofing.', 'Para criar uma ponte L2 (bridge).', 'Não é necessário, o ARP já vem ativo por defeito nas sub-interfaces.'),
        q('O comando "dot1q termination vid 10" faz o quê?', 'Configura a sub-interface para remover a tag VLAN 10 dos pacotes recebidos e adicioná-la aos enviados.', 'Bloqueia a VLAN 10.', 'Inicia um túnel VPN 802.1Q.', 'Transforma o router num switch.'),
        q('A FIB (Forwarding Information Base) é otimizada para quê?', 'Para pesquisa e encaminhamento rápido de pacotes no hardware.', 'Para guardar passwords.', 'Para calcular as métricas do OSPF.', 'Para armazenar mensagens de erro ICMP.'),
        q('Se tivermos o IP 10.10.10.10 com máscara 255.255.255.252 (/30), qual é o endereço de rede?', '10.10.10.8', '10.10.10.0', '10.10.10.10', '10.10.10.12'),
        q('Qual é o IP reservado para loopback (testes internos) no IPv4?', '127.0.0.1', '192.168.0.1', '0.0.0.0', '169.254.0.1'),
        q('O campo TTL (Time to Live) no cabeçalho IP serve para:', 'Evitar loops infinitos decrescendo 1 valor por cada salto num router.', 'Definir o tempo de sessão TCP.', 'Gerar a rotação de logs.', 'Medir o ping em ms.')
      ]
    },
    {
      title: 'Roteamento Estático',
      description: 'Como configurar, analisar e usar rotas estáticas e Default Routes.',
      labs: [
        {
          title: 'Laboratório Iniciante: Configuração de Rota Estática',
          theoryContent: 'As rotas estáticas são manuais e não sobrecarregam o processador do router com cálculos de protocolos dinâmicos.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria uma rota estática para a rede destino 10.1.1.0/24 através do próximo salto 192.168.1.2.', expectedCommand: 'ip route-static 10.1.1.0 24 192.168.1.2', hint: 'Usa ip route-static', outputText: '' },
            { instruction: 'Verifica a tabela de roteamento.', expectedCommand: 'display ip routing-table', hint: 'Usa display ip routing-table', outputText: '10.1.1.0/24 Static 60 0 D 192.168.1.2 GigabitEthernet0/0/0' },
            { instruction: 'Remove a rota que acabaste de criar.', expectedCommand: 'undo ip route-static 10.1.1.0 24 192.168.1.2', hint: 'Usa undo ip route-static', outputText: '' },
            { instruction: 'Verifica novamente para confirmar a remoção.', expectedCommand: 'display ip routing-table', hint: 'Usa display ip routing-table', outputText: 'Routing Tables: Public' }
          ]
        },
        {
          title: 'Laboratório Médio: Rotas Default e Balanceamento',
          theoryContent: 'O Load Balancing (ECMP) ocorre quando existem duas rotas estáticas com o mesmo custo para o mesmo destino.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria uma Rota Default para o gateway 172.16.1.1.', expectedCommand: 'ip route-static 0.0.0.0 0 172.16.1.1', hint: 'Usa ip route-static 0.0.0.0 0 <ip>', outputText: '' },
            { instruction: 'Cria outra Rota Default, mas agora para o gateway 172.16.2.1.', expectedCommand: 'ip route-static 0.0.0.0 0 172.16.2.1', hint: 'Usa ip route-static 0.0.0.0 0 <ip>', outputText: '' },
            { instruction: 'Mostra a tabela de roteamento para ver o balanceamento (ambas as rotas ativas).', expectedCommand: 'display ip routing-table', hint: 'Usa display ip routing-table', outputText: '0.0.0.0/0 Static 60 0 D 172.16.1.1 GigabitEthernet0/0/1\n0.0.0.0/0 Static 60 0 D 172.16.2.1 GigabitEthernet0/0/2' },
            { instruction: 'Verifica como o router reage a um ping (ex: 8.8.8.8) com a tabela ativa.', expectedCommand: 'ping 8.8.8.8', hint: 'Usa ping', outputText: 'PING 8.8.8.8: 56  data bytes, press CTRL_C to break\nReply from 8.8.8.8: bytes=56 Sequence=1 ttl=255 time=10 ms' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Rota Estática Flutuante',
          theoryContent: 'Para configurar um link principal e um de backup, criamos rotas com diferentes Preferências. Menor = melhor.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Primeiro, remove a rota default para o gateway 172.16.2.1.', expectedCommand: 'undo ip route-static 0.0.0.0 0 172.16.2.1', hint: 'Usa undo', outputText: '' },
            { instruction: 'Vamos recriá-la, mas agora como Rota Flutuante (Backup) adicionando uma preference de 100.', expectedCommand: 'ip route-static 0.0.0.0 0 172.16.2.1 preference 100', hint: 'Usa preference 100 no fim', outputText: '' },
            { instruction: 'Mostra a tabela de roteamento ATIVA (Routing Table). Apenas a rota 172.16.1.1 (Pref 60) deverá aparecer.', expectedCommand: 'display ip routing-table', hint: 'Usa display ip routing-table', outputText: '0.0.0.0/0 Static 60 0 D 172.16.1.1 GigabitEthernet0/0/1' },
            { instruction: 'Para ver as rotas escondidas (inativas), mostra todas as rotas (protocol static).', expectedCommand: 'display ip routing-table protocol static', hint: 'Usa display ip routing-table protocol static', outputText: 'Public Routing Table : Static\nSummary Count : 2\n0.0.0.0/0 Static 60 0 D 172.16.1.1 GE0/0/1\n          Static 100 0   172.16.2.1 GE0/0/2' },
            { instruction: 'Simula a falha do link primário, desligando a interface G0/0/1.', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Desliga.', expectedCommand: 'shutdown', hint: 'Usa shutdown', outputText: 'Info: Interface is shutdown.' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Visualiza a tabela de roteamento ATIVA novamente. Agora o Backup (Pref 100) assumiu.', expectedCommand: 'display ip routing-table', hint: 'Usa display ip routing-table', outputText: '0.0.0.0/0 Static 100 0 D 172.16.2.1 GigabitEthernet0/0/2' }
          ]
        }
      ],
      quizzes: [
        q('Na Huawei, qual é o valor da Preferência (Preference) padrão de uma Rota Estática?', '60', '1', '100', '255'),
        q('Qual é a sintaxe correta para criar uma rota default (rota por defeito) via IP 10.0.0.1?', 'ip route-static 0.0.0.0 0.0.0.0 10.0.0.1', 'ip default-route 10.0.0.1', 'route 0.0.0.0 0.0.0.0 10.0.0.1', 'ip route-static 0.0.0.0 255.255.255.255 10.0.0.1'),
        q('Para criar uma Rota Estática Flutuante (Floating Static Route) de backup, o que se deve modificar?', 'A Preferência (Preference) para um valor superior à rota principal.', 'A Métrica (Cost) para um valor inferior.', 'A Máscara de sub-rede para /32.', 'O protocolo de roteamento para RIP.'),
        q('Na Tabela de Roteamento (Routing Table), que regra de ouro dita para onde um pacote é enviado caso haja várias rotas que incluam o destino?', 'Longest Prefix Match (Maior correspondência de máscara).', 'Shortest Path First.', 'Lowest Preference.', 'Highest Metric.'),
        q('Se tens uma rota estática com preferência 60 e uma rota OSPF com preferência 10 para o mesmo destino, qual entra na Routing Table?', 'A rota OSPF (Preferência mais baixa vence).', 'A rota Estática.', 'As duas entram e fazem load balancing.', 'Nenhuma, há um conflito.'),
        q('O que acontece a uma rota estática quando a interface de saída (Next-hop) fica fisicamente Down?', 'A rota é removida automaticamente da Routing Table Ativa.', 'Fica na tabela, mas os pacotes são descartados em buraco negro.', 'Muda para preferência 255.', 'O router congela.'),
        q('O comando "display ip routing-table protocol static" exibe o quê?', 'Apenas as rotas estáticas configuradas, independentemente de estarem ativas ou como backup.', 'O código-fonte do protocolo estático.', 'As estatísticas de erros das rotas estáticas.', 'Apaga todas as rotas estáticas.'),
        q('Qual é o problema de ter exclusivamente roteamento estático numa grande rede com centenas de routers?', 'Não se adapta automaticamente a falhas topológicas nem a novos caminhos.', 'Gasta demasiada CPU.', 'Usa muito tráfego de broadcast.', 'É menos seguro do que o OSPF.'),
        q('Num Router Huawei, as rotas OSPF internas têm a prioridade padrão de 10, e as rotas OSPF externas (importadas) têm a prioridade de:', '150', '200', '60', '110'),
        q('A rota "127.0.0.0/8" na tabela de roteamento é gerada para que fim?', 'Tráfego Loopback (Localhost), e não pode ser reencaminhado para a rede externa.', 'Rota default oculta.', 'Broadcast.', 'Multicast OSPF.')
      ]
    },
    {
      title: 'Fundamentos de OSPF',
      description: 'Open Shortest Path First, protocolo Link-State e configuração de Área Única.',
      labs: [
        {
          title: 'Laboratório Iniciante: Ativação OSPF Básica',
          theoryContent: 'O OSPF usa áreas para hierarquizar a rede. A área 0 é a Backbone.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Ativa o OSPF com Process ID 1 e Router ID 1.1.1.1.', expectedCommand: 'ospf 1 router-id 1.1.1.1', hint: 'Usa ospf 1 router-id 1.1.1.1', outputText: '[Huawei-ospf-1]' },
            { instruction: 'Entra na Área de Backbone (0).', expectedCommand: 'area 0', hint: 'Usa area 0', outputText: '[Huawei-ospf-1-area-0.0.0.0]' },
            { instruction: 'Anuncia a rede diretamente conectada 10.1.1.0/24 usando a Wildcard Mask correspondente (0.0.0.255).', expectedCommand: 'network 10.1.1.0 0.0.0.255', hint: 'Usa network 10.1.1.0 0.0.0.255', outputText: '' },
            { instruction: 'Sai da configuração do OSPF para o system-view.', expectedCommand: 'quit', hint: 'Usa quit e quit novamente', outputText: '[Huawei]' } // Note: technically takes two quits, but simplified here.
          ]
        },
        {
          title: 'Laboratório Médio: Custo e Estados de Vizinho',
          theoryContent: 'O OSPF usa a largura de banda como Custo base (Cost).',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Visualiza os vizinhos OSPF estabelecidos.', expectedCommand: 'display ospf peer brief', hint: 'Usa display ospf peer brief', outputText: 'OSPF Process 1 with Router ID 1.1.1.1\nPeer Statistic Information\n Area Id          Interface                        Neighbor id      State\n 0.0.0.0          GigabitEthernet0/0/0             2.2.2.2          Full' },
            { instruction: 'Entra na interface G0/0/0.', expectedCommand: 'interface GigabitEthernet0/0/0', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/0]' },
            { instruction: 'Visualiza o custo OSPF atual calculado automaticamente.', expectedCommand: 'display ospf interface GigabitEthernet0/0/0', hint: 'Usa display ospf interface', outputText: 'OSPF Process 1 with Router ID 1.1.1.1\nInterfaces\n Area: 0.0.0.0          (MPLS TE not enabled)\n IP Address      Type         State    Cost  Pri\n 10.1.1.1        Broadcast    DR       1     1' },
            { instruction: 'Aumenta artificialmente o custo OSPF da interface para 50.', expectedCommand: 'ospf cost 50', hint: 'Usa ospf cost 50', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Verifica as rotas geradas pelo OSPF na tabela.', expectedCommand: 'display ip routing-table protocol ospf', hint: 'Usa display ip routing-table protocol ospf', outputText: 'Public Routing Table : OSPF\nSummary Count : 1\nOSPF Routing table status : <Active>\nSummary Count : 1' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Eleição DR/BDR',
          theoryContent: 'Numa rede multiacesso (como Ethernet), o OSPF elege um Designated Router (DR) e um Backup (BDR) baseado na Prioridade da interface.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Acede à interface G0/0/0.', expectedCommand: 'interface GigabitEthernet0/0/0', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/0]' },
            { instruction: 'Aumenta a prioridade OSPF para 200 (garantindo que será eleito DR).', expectedCommand: 'ospf dr-priority 200', hint: 'Usa ospf dr-priority 200', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Como a eleição não tem preempção imediata, reseta o processo OSPF número 1.', expectedCommand: 'reset ospf 1 process', hint: 'Usa reset ospf 1 process', outputText: 'Warning: The OSPF process will be reset. Continue? [Y/N]:y' },
            { instruction: 'Verifica se a interface se tornou DR.', expectedCommand: 'display ospf interface GigabitEthernet0/0/0', hint: 'Usa display ospf interface', outputText: 'OSPF Process 1 with Router ID 1.1.1.1\nInterfaces\n Area: 0.0.0.0\n IP Address      Type         State    Cost  Pri\n 10.1.1.1        Broadcast    DR       50    200' },
            { instruction: 'Entra novamente na interface G0/0/0.', expectedCommand: 'interface GigabitEthernet0/0/0', hint: 'Acede à interface', outputText: '[Huawei-GigabitEthernet0/0/0]' },
            { instruction: 'Configura a interface para não participar da eleição (Prioridade 0).', expectedCommand: 'ospf dr-priority 0', hint: 'Usa ospf dr-priority 0', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        }
      ],
      quizzes: [
        q('Que tipo de protocolo de roteamento é o OSPF?', 'Link-State', 'Distance Vector', 'Path Vector', 'Static'),
        q('O OSPF utiliza que algoritmo matemático para encontrar o melhor caminho (Shortest Path)?', 'Dijkstra (SPF)', 'Bellman-Ford', 'DUAL', 'Round-Robin'),
        q('Como o OSPF calcula a métrica (Custo) por defeito?', 'Com base na Largura de Banda (Bandwidth).', 'Com base no Hop Count (Número de Saltos).', 'Com base no Delay e Load.', 'Com base na Preferência configurada manualmente.'),
        q('A que corresponde a Área 0 no OSPF?', 'É a Backbone Area e o centro de toda a topologia hierárquica.', 'É uma Stub Area sem tráfego externo.', 'É uma NSSA (Not So Stubby Area).', 'É apenas um número e não tem significado especial.'),
        q('Qual pacote OSPF é utilizado para descobrir e manter relações com vizinhos (adjacency)?', 'Hello Packet', 'Link State Update (LSU)', 'Link State Request (LSR)', 'Database Description (DD)'),
        q('Qual é o endereço Multicast utilizado pelos routers OSPF para enviar pacotes Hello para todos os outros routers (All OSPF Routers)?', '224.0.0.5', '224.0.0.6', '224.0.0.9', '255.255.255.255'),
        q('O que acontece numa rede Ethernet multiacesso se um router tiver a prioridade OSPF a zero ("ospf dr-priority 0")?', 'Nunca será eleito como DR ou BDR (fica no estado DROther).', 'Torna-se imediatamente o DR.', 'Desliga o processo OSPF na interface.', 'Rejeita todas as mensagens LSA.'),
        q('O estado final de uma adjacência saudável com um vizinho OSPF após sincronizar as bases de dados (LSDB) é:', 'Full', '2-Way', 'Init', 'ExStart'),
        q('No VRP, qual a máscara inversa (Wildcard Mask) correspondente à máscara de sub-rede 255.255.255.0?', '0.0.0.255', '0.0.255.255', '255.255.255.0', '0.255.255.255'),
        q('Qual é o Router ID de um router caso não seja configurado explicitamente no VRP?', 'O endereço IP ativo mais alto das interfaces Loopback, ou o mais alto das físicas se não houver Loopbacks.', 'Sempre 0.0.0.0.', 'O endereço MAC mais alto.', 'O OSPF não arranca sem Router ID forçado.')
      ]
    },
    {
      title: 'OSPF Multi-Área',
      description: 'Comunicação inter-área, LSAs e Routers ABR (Area Border Routers).',
      labs: [
        {
          title: 'Laboratório Iniciante: Configuração Multi-Área',
          theoryContent: 'Routers que conectam a Área 0 a outras áreas (como a Área 1) são chamados ABRs.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Entra no processo OSPF 1.', expectedCommand: 'ospf 1', hint: 'Usa ospf 1', outputText: '[Huawei-ospf-1]' },
            { instruction: 'Entra na Área 0.', expectedCommand: 'area 0', hint: 'Usa area 0', outputText: '[Huawei-ospf-1-area-0.0.0.0]' },
            { instruction: 'Anuncia a interface ligada à backbone (ex: 10.0.12.0/24).', expectedCommand: 'network 10.0.12.0 0.0.0.255', hint: 'Usa network 10.0.12.0 0.0.0.255', outputText: '' },
            { instruction: 'Volta ao processo OSPF (quit).', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei-ospf-1]' },
            { instruction: 'Entra na Área 1.', expectedCommand: 'area 1', hint: 'Usa area 1', outputText: '[Huawei-ospf-1-area-0.0.0.1]' },
            { instruction: 'Anuncia a interface LAN local na Área 1 (192.168.1.0/24).', expectedCommand: 'network 192.168.1.0 0.0.0.255', hint: 'Usa network 192.168.1.0 0.0.0.255', outputText: '' },
            { instruction: 'Sai completamente do OSPF.', expectedCommand: 'quit', hint: 'Usa quit duas vezes ou return', outputText: '[Huawei-ospf-1]' } // Assume first quit goes to ospf view
          ]
        },
        {
          title: 'Laboratório Médio: Inspeção de LSDB e LSAs',
          theoryContent: 'As rotas que vêm de outras áreas aparecem no OSPF como Inter-Area e são criadas pelo ABR através de Type 3 LSAs (Network Summary).',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view se necessário.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Mostra um resumo da Base de Dados Link-State (LSDB).', expectedCommand: 'display ospf lsdb', hint: 'Usa display ospf lsdb', outputText: 'OSPF Process 1 with Router ID 1.1.1.1\n                 Link State Database \n...' },
            { instruction: 'Vê especificamente os LSA criados pelos routers locais na Área 0 (Router LSAs - Tipo 1).', expectedCommand: 'display ospf lsdb router', hint: 'Usa display ospf lsdb router', outputText: 'OSPF Process 1 with Router ID 1.1.1.1\n                         Area: 0.0.0.0\n                 Link State Database \n...' },
            { instruction: 'Verifica a tabela de roteamento procurando rotas Inter-Área (indicadas por O_ASE ou O_IA no OSPF).', expectedCommand: 'display ip routing-table protocol ospf', hint: 'Usa display ip routing-table protocol ospf', outputText: 'Public Routing Table : OSPF\nDestination/Mask Proto Pre Cost Flags NextHop Interface\n192.168.2.0/24 O_IA 10 2 D 10.0.12.2 GigabitEthernet0/0/0' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Injeção de Rota Default no OSPF',
          theoryContent: 'Muitas vezes, apenas o router de borda de internet possui a Rota Default, e injeta a mesma em toda a rede OSPF usando o comando default-route-advertise.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria uma Rota Default Estática estúpida para a Internet (Ex: porta de saída G0/0/2).', expectedCommand: 'ip route-static 0.0.0.0 0 GigabitEthernet0/0/2', hint: 'Usa ip route-static', outputText: '' },
            { instruction: 'Entra no processo OSPF 1.', expectedCommand: 'ospf 1', hint: 'Usa ospf 1', outputText: '[Huawei-ospf-1]' },
            { instruction: 'Injeta esta Rota Default na base de dados OSPF.', expectedCommand: 'default-route-advertise', hint: 'Usa default-route-advertise', outputText: '' },
            { instruction: 'Sai e verifica se a rota externa foi gerada (Type 5 LSA AS-External).', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Usa o comando display ospf lsdb ase.', expectedCommand: 'display ospf lsdb ase', hint: 'Usa display ospf lsdb ase', outputText: 'OSPF Process 1 with Router ID 1.1.1.1\n                 Link State Database\n  Type      : External\n  Ls id     : 0.0.0.0' }
          ]
        }
      ],
      quizzes: [
        q('Qual LSA (Link State Advertisement) é gerado exclusivamente pelo ABR para partilhar rotas entre diferentes áreas?', 'Type 3 LSA (Network Summary LSA)', 'Type 1 LSA (Router LSA)', 'Type 5 LSA (AS External LSA)', 'Type 2 LSA (Network LSA)'),
        q('Qual destas regras de design OSPF multi-área é rigorosamente verdadeira?', 'Todas as áreas (1, 2, etc.) DEVEM ligar-se fisicamente ou virtualmente à Área 0.', 'A Área 0 tem de ter o IP mais baixo.', 'Não podem existir mais de 3 áreas no OSPF.', 'Todas as áreas partilham os mesmos Type 1 e Type 2 LSAs.'),
        q('O comando "default-route-advertise always" no OSPF faz o quê?', 'Injeta uma rota default na rede OSPF mesmo que o router não possua uma rota default estática na sua Routing Table.', 'Limpa a routing table e força todos a enviarem para si.', 'Remove as rotas OSPF.', 'Ativa a partilha de rotas OSPF com BGP.'),
        q('O que é um ASBR (Autonomous System Boundary Router) no OSPF?', 'É o router que injeta rotas externas de outros protocolos de roteamento (ex: Rotas Estáticas, RIP, BGP) para dentro do OSPF.', 'É o router que liga a Área 0 à Área 1.', 'É o Designated Router (DR).', 'É o router mais rápido do sistema.'),
        q('Um LSA Type 5 é gerado por que tipo de router OSPF?', 'ASBR', 'ABR', 'DR', 'Qualquer router interno da Área 0'),
        q('Se dois routers OSPF tiverem sub-redes incompatíveis na interface de ligação, o que acontece à adjacência?', 'Eles param no estado de Init ou não respondem, a adjacência não forma Full.', 'Forma estado Full mas com Erros.', 'O OSPF corrige a máscara automaticamente.', 'Passam a comunicar apenas via Broadcast L2.'),
        q('Para que serve uma Stub Area no OSPF?', 'Para reduzir o tamanho da tabela de roteamento dos routers isolando-os de LSA Tipo 5 (Externos) e injetando uma default.', 'Para ligar diretamente ao BGP.', 'Para acelerar a encriptação de pacotes.', 'É apenas uma área OSPF que falhou a eleição de DR.'),
        q('O comando "display ospf lsdb" permite ver:', 'A base de dados de estados das ligações da qual deriva a árvore do Shortest Path First.', 'A configuração do ficheiro de texto do OSPF.', 'A quantidade de tráfego que os routers consumiram.', 'As palavras-passe MD5 do OSPF.'),
        q('Um LSA do Tipo 2 (Network LSA) é gerado por quem e representa o quê?', 'Gerado pelo DR, representa a rede multiacesso e quais os routers conectados a ela.', 'Gerado pelo ABR, representa as rotas das outras áreas.', 'Gerado pelo ASBR, representa redes estáticas.', 'Gerado pelo Backup DR para pedir sincronização.'),
        q('Na tabela de Roteamento, uma rota inter-área do OSPF possui, por defeito, que valor de Preferência?', '10', '150', '60', '100')
      ]
    }
  ]
}
