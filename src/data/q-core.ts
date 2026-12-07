import type { Question } from './types'
import { SQL50, lc } from './links'

const oopTopic = ['gfg-2024-nov', 'gfg-2024-apr', 'gd-se', 'gd-all']
const dbmsTopic = ['gfg-2024-nov', 'gfg-2024-may', 'gd-intern', 'gd-all']

export const coreQuestions: Question[] = [
  // ───────────────────────── OOP & JAVA – REPORTED ─────────────────────────
  {
    id: 'oop-four-pillars',
    category: 'oop',
    title: 'Explain the 4 pillars of OOP – using your own project',
    prompt: 'Explain encapsulation, abstraction, inheritance and polymorphism, with an example of each from a project on your resume.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-nov', 'medium-tarun'],
    hot: true,
    answer:
      'Prepare one project mapped to all four. Example (payment app): Encapsulation – Account keeps balance private and only debit()/credit() validate changes. Abstraction – a PaymentGateway interface with pay(); callers do not know if it is Razorpay or Stripe. Inheritance – CardPayment and UpiPayment extend Payment, sharing id/amount/status. Polymorphism – List<Payment> where each process() runs its own override at runtime. Say the class names out loud; it shows you actually wrote it.',
  },
  {
    id: 'oop-inheritance-deep',
    category: 'oop',
    title: 'Inheritance – in depth',
    prompt: 'A whole discussion on inheritance: types, how it works in Java, its limits, and alternatives.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-nov'],
    hot: true,
    answer:
      'Types: single, multilevel, hierarchical. Multiple and hybrid only via interfaces in Java, because a class can have one parent – the diamond problem. Constructor chaining: super() runs first, implicitly. Overriding rules: same signature, same or covariant return type, cannot reduce visibility, cannot throw broader checked exceptions; static/private/final methods are not overridden. super.method() calls the parent version. Interfaces with default methods → you must resolve conflicts explicitly. Drawbacks: tight coupling and fragile base class → "favour composition over inheritance" (has-a vs is-a).',
  },
  {
    id: 'oop-abstraction-vs-encapsulation',
    category: 'oop',
    title: 'Abstraction vs encapsulation – with real-world analogies',
    prompt: 'What is the difference between data abstraction and encapsulation? Explain each with a real-life analogy.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-apr'],
    hot: true,
    answer:
      'Abstraction = showing WHAT, hiding HOW (design level): a car exposes steering and pedals, not the engine internals. In Java: abstract classes and interfaces. Encapsulation = bundling data with the methods that guard it and restricting direct access (implementation level): an ATM never lets you touch the cash drawer, only withdraw(). In Java: private fields plus validated getters/setters. One-liner: abstraction hides complexity, encapsulation hides data.',
  },
  {
    id: 'oop-dynamic-binding',
    category: 'oop',
    title: 'Dynamic binding and runtime polymorphism',
    prompt: 'What is dynamic binding? How does it enable runtime polymorphism, and why does that make code extensible?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-apr'],
    answer:
      'Dynamic (late) binding: the JVM picks which overridden method to run from the actual object type at runtime, not the reference type (virtual dispatch through a vtable-like lookup). Shape s = new Circle(); s.area() runs Circle.area(). Static/private/final methods and fields are bound at compile time. Extensibility: new subclasses plug into existing code (List<Shape>) without changing callers – the Open/Closed principle.',
  },
  {
    id: 'oop-compile-vs-runtime-poly',
    category: 'oop',
    title: 'Runtime vs compile-time polymorphism',
    prompt: 'What is runtime polymorphism, and how is it different from compile-time polymorphism?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-all'],
    hot: true,
    answer:
      'Compile-time (static) = method overloading: same name, different parameter lists, resolved by the compiler. Return type alone is not enough. Runtime (dynamic) = method overriding: the subclass redefines a parent method, and the JVM resolves the call from the object type through a parent reference. Java has no user-defined operator overloading (C++ does).',
  },
  {
    id: 'oop-what-is-oop',
    category: 'oop',
    title: 'What is Object-Oriented Programming?',
    prompt: 'Define OOP and why we use it.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-all', 'gd-se1'],
    answer:
      'A paradigm that models software as objects – state (fields) plus behaviour (methods) – created from classes. Built on the 4 pillars. Benefits: modularity, reuse, easier maintenance and extension, and real-world modelling. Contrast: procedural code (functions acting on data). Give one concrete example from your code.',
  },
  {
    id: 'oop-class-vs-interface',
    category: 'oop',
    title: 'Class vs interface (and abstract class vs interface)',
    prompt: 'What is the difference between a class and an interface? When would you pick an abstract class over an interface?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-all', 'sto'],
    hot: true,
    answer:
      'Interface = a contract: methods are abstract by default (plus default/static/private since Java 8/9), fields are public static final, no constructors, and a class can implement many. Abstract class: can hold state, constructors and concrete methods, any access modifiers, single inheritance. Use an interface for a capability shared by unrelated classes (Comparable, Runnable). Use an abstract class for a base with shared state and code (AbstractList). Since Java 8 the gap is narrower, but state and constructors remain the deciding difference.',
  },
  {
    id: 'oop-exception-handling',
    category: 'oop',
    title: 'Exception handling in Java / C++',
    prompt: 'How does exception handling work in Java (or C++)? Checked vs unchecked, finally, throw vs throws, custom exceptions.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['lc-2021'],
    answer:
      'try/catch/finally; finally always runs except on System.exit or a JVM crash. Checked exceptions (IOException, SQLException) must be caught or declared; unchecked ones (RuntimeException: NPE, IndexOutOfBounds, IllegalArgument) need not be. Error (OutOfMemoryError) is not meant to be caught. throw raises one exception; throws declares it in the signature. try-with-resources auto-closes AutoCloseable. Custom: extend Exception (checked) or RuntimeException. Catch the most specific types first. C++: try/catch/throw, no finally – use RAII and destructors instead, plus noexcept.',
  },
  {
    id: 'oop-singleton',
    category: 'oop',
    title: 'Design a singleton class',
    prompt: 'Write a class that can only ever have one instance. Make it thread-safe.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-platform'],
    hot: true,
    answer:
      'Private constructor + static getInstance(). Thread-safe options: (1) eager – static final instance; (2) double-checked locking – private static volatile instance; check null, synchronized(Class), check again; (3) Bill Pugh – a static inner Holder class (lazy and thread-safe through class loading); (4) enum Singleton { INSTANCE } – the best option, because it also survives reflection and serialization. Know how reflection, cloning and serialization can break the others (readResolve fixes serialization).',
  },
  {
    id: 'oop-java-code',
    category: 'oop',
    title: 'OOP + Java-specific questions in detail, then write code in Java',
    prompt: 'Reviewers describe a round with detailed OOP and Java questions followed by writing working code in Java.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-se', 'gd-all', 'gd-intern'],
    answer:
      'TraceLink is a Java shop (job postings list Java, Dropwizard, REST, microservices on AWS), so interview in Java if you can. Revise: collections, String/StringBuilder, equals/hashCode, exceptions, static/final, interfaces, generics basics, and Java 8 streams. Write compilable code with proper class and method signatures, not pseudo-code.',
  },
  {
    id: 'oop-cpp-output',
    category: 'oop',
    title: 'Predict the output of a C++ snippet',
    prompt: 'You are shown a short C++ program and asked what it prints.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['ab-all'],
    answer:
      'Classic traps: i++ vs ++i in one expression, integer division and implicit casts, a static local variable keeping its value across calls, pointer arithmetic and arrays decaying to pointers, references vs copies in function arguments, virtual vs non-virtual calls through a base pointer, constructor/destructor order (base→derived, then reverse), sizeof of a struct with padding, and missing break in a switch. Trace line by line on paper.',
  },
  // From an experienced SDET interview (SoftwareTestingo) – core Java items useful for any role
  {
    id: 'oop-static-block',
    category: 'oop',
    title: 'Static block, and why main() is static',
    prompt: 'What is a static block? Why is main() static, and will the class run without a static main?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto'],
    caveat: 'Asked in an experienced SDET interview; core Java, so still relevant.',
    answer:
      'A static block runs once, when the class is loaded, before main – used to initialise static data. main is static so the JVM can call it without creating an object. Without public static void main(String[]) the class compiles, but the launcher errors with "main method not found" (Java 21+ allows instance main methods as a preview/finalised feature – mention it as a bonus).',
  },
  {
    id: 'oop-execution-order',
    category: 'oop',
    title: 'Execution order: static block vs main vs constructor (vs instance block)',
    prompt: 'A class has a static block, a main method, and a constructor. In what order do they execute?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto'],
    caveat: 'Asked in an experienced SDET interview.',
    answer:
      'Static block (once, at class load) → main → when new is called: instance initializer blocks → constructor body. With inheritance: parent static → child static → main → parent instance block → parent constructor → child instance block → child constructor.',
  },
  {
    id: 'oop-final-finally-finalize',
    category: 'oop',
    title: 'final vs finally vs finalize',
    prompt: 'Explain final, finally and finalize in Java.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto'],
    answer:
      'final: keyword – a variable cannot be reassigned, a method cannot be overridden, a class cannot be extended. finally: a block after try/catch that always runs (cleanup). finalize(): an Object method the GC may call before reclaiming an object. Deprecated since Java 9 and unreliable; use try-with-resources or Cleaner instead.',
  },
  {
    id: 'oop-list-vs-set',
    category: 'oop',
    title: 'List vs Set (and which classes implement them)',
    prompt: 'What is the difference between a List and a Set, and what are their main implementations?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto'],
    answer:
      'List: ordered, index-based, allows duplicates – ArrayList (dynamic array, O(1) get), LinkedList (O(1) insert at ends), Vector (synchronized, legacy). Set: no duplicates – HashSet (no order, O(1)), LinkedHashSet (insertion order), TreeSet (sorted, O(log n), Red-Black tree). Both extend Collection.',
  },
  {
    id: 'oop-hashmap-hashtable',
    category: 'oop',
    title: 'HashMap vs Hashtable (and how HashMap works)',
    prompt: 'What are HashMap and Hashtable? How do they differ, and how does HashMap work internally?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto'],
    hot: true,
    answer:
      'Hashtable: synchronized, no null key/value, legacy. HashMap: not synchronized, one null key, faster. For concurrency use ConcurrentHashMap. Internals: an array of buckets; index = hash(key) & (n−1); collisions are chained in a linked list, which becomes a Red-Black tree when a bucket holds more than 8 entries (Java 8). It resizes ×2 at load factor 0.75. That is why equals() and hashCode() must be consistent.',
  },
  {
    id: 'oop-override-super',
    category: 'oop',
    title: 'Overriding output + the super keyword',
    prompt:
      'class A { result() } and class B extends A { result() }. Which method runs when you call it on a B object? How do you call A\'s version from B?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto'],
    answer:
      'B.result() runs – the overriding method wins, even through an A reference (A a = new B()). Use super.result() inside B to call the parent version. super(...) in a constructor calls the parent constructor and must be the first statement. Static methods are hidden, not overridden: A.staticM() resolves by reference type.',
  },
  {
    id: 'oop-interface-object',
    category: 'oop',
    title: 'Can you create an object of an interface / a static class?',
    prompt: 'Can you instantiate an interface? How do you create an object of a static class?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto'],
    answer:
      'You cannot call new on an interface, but you can (a) instantiate an implementing class, (b) write an anonymous class new Runnable() { public void run() {...} }, or (c) use a lambda for a functional interface. Only nested classes can be static: new Outer.Nested() – no outer instance needed (unlike inner classes: outer.new Inner()).',
  },

  // ───────────────────────── OOP & JAVA – PREP ─────────────────────────
  ...(
    [
      ['oop-prep-overload-override', 'Overloading vs overriding', 'Overloading: same name, different params, same class, compile time. Overriding: same signature in a subclass, runtime. @Override catches mistakes.'],
      ['oop-prep-equals-hashcode', 'equals() and hashCode() contract', 'Equal objects must have equal hashCodes (not vice versa). Override both, or HashMap/HashSet break. == compares references; equals compares content.'],
      ['oop-prep-string', 'Why is String immutable? String pool, StringBuilder vs StringBuffer', 'Immutable for security, thread-safety, hashCode caching and pooling. Literals live in the string pool; new String() creates a heap object. StringBuilder is mutable and fast; StringBuffer is synchronized.'],
      ['oop-prep-access', 'Access modifiers', 'private (class) < default/package < protected (package + subclasses) < public.'],
      ['oop-prep-memory', 'Stack vs heap, garbage collection', 'Stack: method frames, primitives and references, per thread. Heap: objects, shared. GC reclaims unreachable objects – generational (young/old), mark-sweep-compact; G1 is the default.'],
      ['oop-prep-threads', 'Multithreading basics: Thread vs Runnable, synchronized, volatile', 'Prefer Runnable/Callable with an ExecutorService. synchronized gives mutual exclusion and visibility; volatile gives visibility only (no atomicity). Know race conditions, deadlock, AtomicInteger, ConcurrentHashMap.'],
      ['oop-prep-solid', 'SOLID principles', 'Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion – one line plus one example each.'],
      ['oop-prep-composition', 'Composition vs inheritance', 'has-a vs is-a. Composition is more flexible and lets you swap behaviour at runtime (strategy). Inheritance is for a true is-a with shared behaviour.'],
      ['oop-prep-java8', 'Java 8 features: lambdas, streams, Optional, functional interfaces', 'list.stream().filter(...).map(...).collect(...); Optional avoids null checks; default methods in interfaces; method references.'],
      ['oop-prep-comparable', 'Comparable vs Comparator', 'Comparable: natural order inside the class (compareTo). Comparator: an external, pluggable order (compare) – Comparator.comparing(Student::getMarks).reversed().'],
      ['oop-prep-arraylist-linkedlist', 'ArrayList vs LinkedList', 'ArrayList: O(1) random access, amortised O(1) append, O(n) middle insert. LinkedList: O(1) insert/remove at ends with a node reference, O(n) access. ArrayList wins in practice (cache locality).'],
      ['oop-prep-immutable', 'How to make a class immutable', 'final class, private final fields, no setters, deep-copy mutable inputs/outputs in the constructor and getters.'],
      ['oop-prep-shallow-deep', 'Shallow vs deep copy (clone)', 'Shallow copies references; deep copies the nested objects too. Prefer copy constructors over Cloneable.'],
      ['oop-prep-generics', 'Generics and type erasure', 'Compile-time type safety; types are erased at runtime; bounded types <T extends Number>; wildcards ? extends / ? super (PECS).'],
    ] as const
  ).map(
    ([id, title, answer]): Question => ({
      id,
      category: 'oop',
      title,
      prompt: title,
      evidence: 'prep',
      round: 'Technical',
      sources: oopTopic,
      answer,
      why: 'TraceLink asks OOP and Java in detail (pillars, inheritance, polymorphism, interfaces). These are the standard follow-ups in a Java-heavy round.',
    }),
  ),

  // ───────────────────────── SQL & DBMS – REPORTED ─────────────────────────
  {
    id: 'dbms-acid',
    category: 'dbms',
    title: 'ACID properties – in detail',
    prompt: 'Explain Atomicity, Consistency, Isolation and Durability with examples.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-nov', 'medium-tarun'],
    hot: true,
    answer:
      'Use a bank transfer of ₹100 from A to B. Atomicity: both debit and credit happen or neither does (rollback via an undo log). Consistency: the transaction moves the DB from one valid state to another (constraints hold; total money unchanged). Isolation: concurrent transactions do not see each other\'s partial work (locks/MVCC; isolation levels). Durability: once committed it survives crashes (write-ahead log / redo log flushed to disk). Then mention isolation levels as a follow-up.',
  },
  {
    id: 'dbms-joins',
    category: 'dbms',
    title: 'Types of JOINs – explain with examples',
    prompt: 'What are the different types of joins? Show what each returns on two small tables.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-may'],
    hot: true,
    practice: [lc(175, 'combine-two-tables'), lc(181, 'employees-earning-more-than-their-managers'), lc(183, 'customers-who-never-order')],
    answer:
      'INNER: only matching rows. LEFT: all left rows + matches (NULLs otherwise). RIGHT: mirror. FULL OUTER: all rows from both (MySQL has no FULL – use LEFT UNION RIGHT). CROSS: Cartesian product. SELF join: a table joined to itself (employee → manager). Anti-join: LEFT JOIN … WHERE right.id IS NULL (customers who never ordered). Draw two 3-row tables and show each output.',
  },
  {
    id: 'dbms-project-queries',
    category: 'dbms',
    title: 'Write 2–3 SQL queries on your own project\'s database',
    prompt: 'Because the candidate\'s projects used a database, the interviewer asked for a few simple MySQL queries on that schema.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-may'],
    answer:
      'Know your project\'s schema cold – tables, keys, relationships – and be able to write: a filtered SELECT, a JOIN across two tables, a GROUP BY + HAVING aggregate, a top-N with ORDER BY/LIMIT, and an UPDATE with WHERE. Explain your indexes.',
  },
  {
    id: 'dbms-second-highest',
    category: 'dbms',
    title: 'SQL: second-highest marks of a student',
    prompt: 'Write a query to find the second-highest marks in a Students table.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-all'],
    hot: true,
    practice: [lc(176, 'second-highest-salary'), lc(177, 'nth-highest-salary'), lc(178, 'rank-scores')],
    answer:
      '1) SELECT MAX(marks) FROM Students WHERE marks < (SELECT MAX(marks) FROM Students); 2) SELECT DISTINCT marks FROM Students ORDER BY marks DESC LIMIT 1 OFFSET 1; (wrap it so it returns NULL when absent); 3) Window: SELECT marks FROM (SELECT marks, DENSE_RANK() OVER (ORDER BY marks DESC) r FROM Students) t WHERE r = 2; Know the RANK vs DENSE_RANK vs ROW_NUMBER difference, and generalise to the Nth highest.',
  },
  {
    id: 'dbms-oa-sql',
    category: 'dbms',
    title: 'One SQL query in the online assessment',
    prompt: 'The 2021 HackerRank OA had one easy–medium SQL query, and the Jan 2026 internship round 1 included SQL queries.',
    evidence: 'reported',
    round: 'OA',
    sources: ['lc-2021', 'gd-intern'],
    practice: [SQL50, lc(184, 'department-highest-salary'), lc(185, 'department-top-three-salaries')],
    answer:
      'Finish LeetCode SQL 50. Must-have patterns: GROUP BY + HAVING, JOIN + aggregate, subquery in WHERE, correlated subquery, window functions (DENSE_RANK per department), CASE WHEN, date filtering, and deduplication.',
  },
  {
    id: 'dbms-round',
    category: 'dbms',
    title: 'A dedicated DBMS round',
    prompt: 'One candidate cleared the coding round but failed the next one, which was DBMS-focused.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-all'],
    answer:
      'Do not skip DBMS. Cover: ACID, normalization (1NF–BCNF), keys, indexing (B+ tree), transactions & isolation levels, joins, SQL vs NoSQL, and writing queries live. The prep cards below cover each.',
  },

  // ───────────────────────── SQL & DBMS – PREP ─────────────────────────
  ...(
    [
      ['dbms-prep-normalization', 'Normalization: 1NF, 2NF, 3NF, BCNF', '1NF atomic values; 2NF no partial dependency on part of a composite key; 3NF no transitive dependency; BCNF every determinant is a candidate key. Denormalise on purpose for read-heavy systems.'],
      ['dbms-prep-indexes', 'Indexes: what, why, B+ tree, clustered vs non-clustered', 'An index trades write speed and space for faster reads. B+ tree: balanced, leaves linked → range scans. Clustered = table rows stored in key order (one per table; the PK in InnoDB). Non-clustered = a separate structure pointing to rows. Composite indexes follow the leftmost-prefix rule.'],
      ['dbms-prep-keys', 'Keys: primary, candidate, super, foreign, composite, unique', 'Super key ⊇ candidate key (minimal) → one chosen as primary. Foreign key references another table\'s PK (referential integrity, ON DELETE CASCADE). Unique allows one NULL (MySQL allows several).'],
      ['dbms-prep-delete-truncate', 'DELETE vs TRUNCATE vs DROP', 'DELETE: DML, row by row, WHERE allowed, can roll back, fires triggers. TRUNCATE: DDL, removes all rows fast, resets identity. DROP: removes the table structure itself.'],
      ['dbms-prep-where-having', 'WHERE vs HAVING, GROUP BY order of execution', 'Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. WHERE filters rows before grouping; HAVING filters groups (and can use aggregates).'],
      ['dbms-prep-isolation', 'Isolation levels and anomalies', 'Read uncommitted (dirty reads) → Read committed → Repeatable read (MySQL default; non-repeatable reads prevented) → Serializable (phantoms prevented). MVCC vs locking.'],
      ['dbms-prep-sql-nosql', 'SQL vs NoSQL – when to use which', 'SQL: schema, joins, ACID, strong consistency. NoSQL (document/key-value/column/graph): flexible schema, horizontal scaling, often eventual consistency. TraceLink job posts list both RDBMS and NoSQL, so have a story for each.'],
      ['dbms-prep-transactions-locks', 'Transactions, locking and deadlock in a DB', 'Shared vs exclusive locks, two-phase locking. A deadlock happens when two transactions wait on each other; the DB detects the cycle and rolls one back. Avoid it by taking locks in a consistent order.'],
      ['dbms-prep-views-procs', 'Views, stored procedures, triggers', 'View = a saved query (virtual table); a materialised view stores results. Stored procedure = precompiled SQL logic. Trigger = runs automatically on INSERT/UPDATE/DELETE.'],
      ['dbms-prep-er', 'ER model: entities, relationships, cardinality', 'One-to-one, one-to-many, many-to-many (needs a junction table). Be able to draw the ER diagram for your own project.'],
      ['dbms-prep-dept-highest', 'SQL: highest salary in each department', 'JOIN Department; WHERE (deptId, salary) IN (SELECT deptId, MAX(salary) … GROUP BY deptId), or DENSE_RANK() OVER (PARTITION BY deptId ORDER BY salary DESC) = 1.'],
      ['dbms-prep-duplicates', 'SQL: find / delete duplicate rows', 'Find: GROUP BY email HAVING COUNT(*) > 1. Delete keeping the smallest id: DELETE p1 FROM Person p1 JOIN Person p2 ON p1.email = p2.email AND p1.id > p2.id.'],
      ['dbms-prep-self-join', 'SQL: employees earning more than their managers (self join)', 'SELECT e.name FROM Employee e JOIN Employee m ON e.managerId = m.id WHERE e.salary > m.salary.'],
    ] as const
  ).map(
    ([id, title, answer]): Question => ({
      id,
      category: 'dbms',
      title,
      prompt: title,
      evidence: 'prep',
      round: 'Technical',
      sources: dbmsTopic,
      answer,
      practice:
        id === 'dbms-prep-dept-highest'
          ? [lc(184, 'department-highest-salary')]
          : id === 'dbms-prep-duplicates'
            ? [lc(182, 'duplicate-emails'), lc(196, 'delete-duplicate-emails')]
            : id === 'dbms-prep-self-join'
              ? [lc(181, 'employees-earning-more-than-their-managers')]
              : undefined,
      why: 'TraceLink asked ACID, joins, SQL queries and the second-highest query, and one candidate failed a DBMS round. These are the standard neighbours of those questions.',
    }),
  ),

  // ───────────────────────── OS & NETWORKS – PREP ─────────────────────────
  ...(
    [
      ['os-process-thread', 'Process vs thread', 'Process: its own address space, heavier, isolated, IPC to talk. Thread: shares the process memory, own stack and registers, cheaper context switch, needs synchronisation.'],
      ['os-deadlock', 'Deadlock: 4 necessary conditions and handling', 'Mutual exclusion, hold and wait, no preemption, circular wait. Handle by prevention (break one condition, e.g. lock ordering), avoidance (Banker\'s algorithm), detection + recovery, or ignoring it (ostrich).'],
      ['os-mutex-semaphore', 'Mutex vs semaphore', 'Mutex: a lock with ownership – only the locker unlocks; one thread inside. Semaphore: a counter (wait/signal), lets N threads in, no ownership. A binary semaphore is not quite a mutex.'],
      ['os-race', 'Race condition, critical section, synchronisation', 'A race happens when the outcome depends on interleaving (count++ is read-modify-write). Protect the critical section with locks/atomics; the solution must give mutual exclusion, progress and bounded waiting.'],
      ['os-scheduling', 'CPU scheduling algorithms', 'FCFS (convoy effect), SJF/SRTF (optimal average wait, can starve), Priority (starvation → aging), Round Robin (time quantum, good response), multilevel feedback queue.'],
      ['os-memory', 'Paging, segmentation, virtual memory, page fault, thrashing', 'Paging: fixed-size pages/frames, page table, TLB cache; no external fragmentation. Segmentation: variable logical segments. Virtual memory: pages loaded on demand; a page fault loads from disk. Thrashing: more time paging than working (working set too large).'],
      ['os-page-replacement', 'Page replacement: FIFO, LRU, Optimal', 'FIFO is simple (Belady\'s anomaly). LRU is the practical best (approximated by the clock algorithm). Optimal (evict the page used furthest in future) is the theoretical benchmark.'],
      ['os-context-switch', 'Context switching and user vs kernel mode', 'Saving and restoring registers, PC and memory maps when switching processes/threads. A system call moves user → kernel mode through a trap.'],
      ['os-producer-consumer', 'Producer–consumer problem', 'Bounded buffer with a mutex plus two semaphores (empty, full), or a BlockingQueue in Java.'],
      ['cn-tcp-udp', 'TCP vs UDP', 'TCP: connection-oriented (3-way handshake), reliable, ordered, flow and congestion control – HTTP, DB connections. UDP: connectionless, no guarantees, low latency – DNS, video, games.'],
      ['cn-url', 'What happens when you type a URL and press Enter?', 'DNS resolution (cache → resolver → root → TLD → authoritative), TCP handshake, TLS handshake, HTTP request, load balancer → app server → DB, response, browser renders. Keep it backend-focused.'],
      ['cn-osi', 'OSI vs TCP/IP model', 'OSI 7: Physical, Data link, Network, Transport, Session, Presentation, Application. TCP/IP 4: Link, Internet, Transport, Application. Know one protocol per layer (Ethernet, IP, TCP, HTTP).'],
      ['cn-http', 'HTTP methods, status codes, idempotency, HTTP vs HTTPS', 'GET/PUT/DELETE are idempotent; POST is not; PATCH is partial. 2xx success, 3xx redirect, 4xx client error (400, 401, 403, 404, 409, 429), 5xx server. HTTPS = HTTP over TLS (encryption plus certificates).'],
    ] as const
  ).map(
    ([id, title, answer]): Question => ({
      id,
      category: 'oscn',
      title,
      prompt: title,
      evidence: 'prep',
      round: 'Technical',
      sources: ['gd-all'],
      answer,
      why: 'No TraceLink write-up quotes a specific OS or networking question. One review advises preparing OS, networks and DBMS for core rounds, and these are the questions campus interviewers default to.',
    }),
  ),
]
