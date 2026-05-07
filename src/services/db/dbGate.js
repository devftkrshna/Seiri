import { db } from "../../db";


// Gate topics

export async function getAllGateTopics() {
  const gateTopics = await db.gateTopics.toArray();

  return gateTopics || [];
}

export async function updateGateTopic(id, updatedFields) {
  await db.gateTopics.update(id, updatedFields);
}

// Gate scores

export async function getAllGateScoresByDate() {
  const gateScores = await db.gateScores.orderBy('date').reverse().toArray();

  return gateScores || [];
}

export async function createGateScore(gateScore) {
  await db.gateScores.add(gateScore);
}

export async function deleteGateScore(id) {
  await db.gateScores.delete(id);
}


// Seeding mechanism 

export async function seedGateTopics() {
  const count = await db.gateTopics.count();
  if (count === 136) return;

  const existingTopics = await db.gateTopics.toArray();
  const existingMap = new Map();
  existingTopics.forEach(t => existingMap.set(t.name, t));

  const subjects = {
    'Engineering Mathematics': [
      'Propositional logic', 'First order logic', 'Sets', 'Relations', 'Functions',
      'Partial orders and lattices', 'Monoids', 'Groups', 'Graphs: Connectivity',
      'Graphs: Matching', 'Graphs: Colouring', 'Combinatorics: Counting',
      'Combinatorics: Recurrence relations', 'Combinatorics: Generating functions',
      'Linear Algebra: Matrices', 'Linear Algebra: Determinants', 'Linear Algebra: System of linear equations',
      'Linear Algebra: Eigenvalues and eigenvectors', 'Linear Algebra: LU decomposition',
      'Calculus: Limits', 'Calculus: Continuity and differentiability', 'Calculus: Maxima and minima',
      'Calculus: Mean value theorem', 'Calculus: Integration', 'Probability: Random variables',
      'Probability: Uniform distribution', 'Probability: Normal distribution', 'Probability: Exponential distribution',
      'Probability: Poisson distribution', 'Probability: Binomial distributions', 'Probability: Mean, median, mode',
      'Probability: Standard deviation', 'Probability: Conditional probability', 'Probability: Bayes theorem'
    ],
    'Digital Logic': [
      'Boolean algebra', 'Combinational circuits', 'Sequential circuits',
      'Minimization', 'Number representations', 'Computer arithmetic (fixed point)',
      'Computer arithmetic (floating point)'
    ],
    'Computer Organization and Architecture': [
      'Machine instructions and addressing modes', 'ALU, data-path and control unit',
      'Instruction pipelining', 'Pipeline hazards', 'Memory hierarchy: cache',
      'Memory hierarchy: main memory', 'Memory hierarchy: secondary storage',
      'I/O interface (interrupt mode)', 'I/O interface (DMA mode)'
    ],
    'Programming and Data Structures': [
      'Programming in C', 'Recursion', 'Arrays', 'Stacks', 'Queues',
      'Linked lists', 'Trees', 'Binary search trees', 'Binary heaps', 'Graphs'
    ],
    'Algorithms': [
      'Searching', 'Sorting', 'Hashing', 'Asymptotic worst case time and space complexity',
      'Algorithm design: Greedy', 'Algorithm design: Dynamic programming',
      'Algorithm design: Divide-and-conquer', 'Graph traversals', 'Minimum spanning trees',
      'Shortest paths'
    ],
    'Theory of Computation': [
      'Regular expressions', 'Finite automata', 'Context-free grammars', 'Push-down automata',
      'Regular languages', 'Context-free languages', 'Pumping lemma', 'Turing machines', 'Undecidability'
    ],
    'Compiler Design': [
      'Lexical analysis', 'Parsing', 'Syntax-directed translation', 'Runtime environments',
      'Intermediate code generation', 'Local optimization',
      'Data flow analyses: constant propagation', 'Data flow analyses: liveness analysis',
      'Data flow analyses: common sub expression elimination'
    ],
    'Operating System': [
      'System calls', 'Processes', 'Threads', 'Inter-process communication',
      'Concurrency and synchronization', 'Deadlock', 'CPU scheduling', 'I/O scheduling',
      'Memory management', 'Virtual memory', 'File systems'
    ],
    'Databases': [
      'ER-model', 'Relational model: relational algebra', 'Relational model: tuple calculus',
      'Relational model: SQL', 'Integrity constraints', 'Normal forms', 'File organization',
      'Indexing (B and B+ trees)', 'Transactions', 'Concurrency control'
    ],
    'Computer Networks': [
      'Concept of layering: OSI Protocol Stack', 'Concept of layering: TCP/IP Protocol Stack',
      'Basics of packet switching', 'Basics of circuit switching', 'Basics of virtual circuit-switching',
      'Data link layer: framing', 'Data link layer: error detection', 'Data link layer: Medium Access Control',
      'Data link layer: Ethernet bridging', 'Routing protocols: shortest path', 'Routing protocols: flooding',
      'Routing protocols: distance vector', 'Routing protocols: link state routing',
      'Fragmentation and IP addressing', 'IPv4', 'CIDR notation',
      'Basics of IP support protocols (ARP, DHCP, ICMP)', 'Network Address Translation (NAT)',
      'Transport layer: flow control and congestion control', 'UDP', 'TCP', 'Sockets',
      'Application layer protocols: DNS', 'Application layer protocols: SMTP',
      'Application layer protocols: HTTP', 'Application layer protocols: FTP', 'Application layer protocols: Email'
    ]
  };

  const topics = [];
  for (const [subject, topicNames] of Object.entries(subjects)) {
    for (const name of topicNames) {
      const existing = existingMap.get(name);
      topics.push({
        subject,
        name,
        status: existing?.status || 'not_started',
        completed: existing?.completed || false,
        revisionCount: existing?.revisionCount || 0,
        problemsSolved: existing?.problemsSolved || 0
      });
    }
  }

  await db.gateTopics.clear();
  await db.gateTopics.bulkAdd(topics);
}
