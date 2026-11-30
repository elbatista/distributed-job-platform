
# Java studies

Absolutely. With your background, I would optimize for **depth, precision, and modern Java idioms**, not syntax drills. The goal for the month should be: “I can explain why Java behaves the way it does, write idiomatic modern Java without constantly looking things up, reason about concurrency/JVM behavior, and build a production-quality Spring Boot service.”

I’d assume roughly **2–2.5 hours/day on weekdays and 3–4 hours on weekends**, around 65–75 focused hours total.

### The project that ties the month together

Instead of building another CRUD “Todo API,” build a small **distributed job execution service**. It plays directly to your background while forcing you to exercise Java.

The service should accept jobs over HTTP, persist them, execute them asynchronously, support retries/timeouts/idempotency, expose status, call an external service, publish domain events, and expose metrics. By the end, add PostgreSQL, Spring Data, transactions, Testcontainers, security, structured logging, Actuator/Micrometer, concurrency, and good integration tests.

That becomes your laboratory for everything you learn.

### One-month plan

| Period                                | Focus                                                                 | What you should know/do                                                                                                                                                                                                                                                                               |
| ------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Week 1 — Modern Java deeply**       | Language and standard library                                         | Generics, variance/wildcards, equality/hashCode, immutability, records, sealed classes, enums, pattern matching, switch expressions, exceptions, lambdas, method references, Streams, collectors, Optional, Date/Time, NIO.2                                                                          |
| **Week 2 — Concurrency, JVM, design** | What separates strong Java developers from people who merely use Java | Java Memory Model, happens-before, `volatile`, synchronized, locks, atomics, concurrent collections, executors, `CompletableFuture`, virtual threads, thread interruption/cancellation, JVM memory, GC basics, JIT, profiling, reflection, annotations, class loading; then idiomatic design patterns |
| **Week 3 — Spring & Spring Boot**     | Understand Spring rather than memorizing annotations                  | IoC/DI, bean lifecycle, component scanning, configuration, auto-configuration, starters, configuration properties, MVC, REST, validation, exception handling, Data/JPA, transactions, HTTP clients, testing, Testcontainers, security basics, Actuator, metrics and observability                     |
| **Week 4 — Production Java/Spring**   | Build and defend architectural choices                                | Complete the job service, concurrency model, transaction boundaries, error model, resilience, retries, idempotency, observability, integration tests, performance investigation, refactoring, code review and Java certification-style edge cases                                                     |

The current Spring generation is worth learning directly: Spring Boot **4.1.1** is stable now, based on the Spring Framework 7 generation. Spring Framework 7 embraces Java 25 while retaining Java 17 compatibility. ([Home][1])

## Week 1: become fluent in modern Java again

Spend the first two days aggressively revisiting the parts developers often think they understand better than they actually do: object initialization order, inheritance, interfaces/default methods, nested classes, `equals`/`hashCode`, immutability, exceptions, generics and type erasure.

Generics deserve particular attention. You should be comfortable explaining things like why `List<Integer>` isn't a `List<Number>`, PECS, `? extends T` vs `? super T`, generic methods, bounds, erasure and bridge methods without hesitation.

Days 3–4 should focus on how Java changed while you were standing still: records, sealed hierarchies, pattern matching, modern `switch`, text blocks, local variable inference and newer collection APIs. Model your job domain with something like a sealed hierarchy:

```java
sealed interface JobResult
        permits JobSuccess, JobFailure, JobTimeout {}

record JobSuccess(String jobId, Duration duration)
        implements JobResult {}

record JobFailure(String jobId, Throwable cause)
        implements JobResult {}

record JobTimeout(String jobId, Duration timeout)
        implements JobResult {}
```

Then deliberately use pattern matching rather than old-school casting-heavy code.

Days 5–7: lambdas, functional interfaces, streams and collectors. Don't stop at `map/filter/collect`. Make yourself comfortable with `flatMap`, primitive streams, reductions, collector composition, grouping/partitioning, custom collectors, lazy evaluation and stream pitfalls.

The exercise I would use is: **implement the same nontrivial transformation three ways — imperative, Streams, and a hybrid — and decide which is actually clearest.** Mastery includes knowing when *not* to use a stream.

**Maven exercise.** Once the wrapper is in place, run `./mvnw -pl job-domain dependency:tree` and `./mvnw -pl job-domain help:effective-pom`. Locate the managed JUnit and AssertJ versions and the compiler release inherited from the Spring Boot parent. Explain why the test dependencies are available to test code and absent from the main compilation and runtime classpaths.

## Week 2: this is the important week

For someone with a distributed-systems PhD, I'd spend disproportionately more time here.

Start with the Java Memory Model. Be able to reason precisely about visibility, atomicity, ordering, safe publication and happens-before. Write small programs that are deliberately broken and explain exactly why.

Then work through `synchronized`, `volatile`, `ReentrantLock`, atomics, `ConcurrentHashMap`, semaphores, latches, executors and futures.

After that, spend serious time on **virtual threads**. They became a permanent Java feature with Java 21 and radically change the economics of thread-per-request-style concurrency. ([OpenJDK][2])

Write the job executor first using an `ExecutorService`, then using virtual threads. Benchmark or at least instrument both. Explore cancellation, interruption, blocking I/O and back-pressure. Structured concurrency is also worth understanding, but distinguish stable Java features from preview APIs; structured concurrency remains a preview API in Java 25. ([OpenJDK][3])

Then spend a couple of days on JVM mechanics: stack vs heap, object allocation, escape analysis conceptually, class loading, bytecode, JIT compilation, GC families, heap dumps, thread dumps, JFR and profiling.

Don't try to become a JVM engineer in two days. You want to reach the point where, when a Java service suddenly consumes 8 GB of memory or stalls at 100% CPU, you know **what evidence to collect and how to reason about it**.

### Patterns, but not “memorize the GoF book”

I'd revisit Strategy, Factory, Builder, Adapter, Decorator, Template Method, Observer and Proxy, but focus on how modern Java changes their implementation.

For example, lambdas often make Strategy classes unnecessary. Records often eliminate builders for small immutable value objects. Sealed interfaces can produce much cleaner domain models. Spring itself extensively uses proxies, factories, decorators, dependency injection and template-style abstractions.

More importantly, practice **SOLID judiciously**, composition over inheritance, immutability, tell-don't-ask, dependency inversion, hexagonal architecture and domain boundaries.

## Week 3: Spring without annotation cargo culting

Your central question for this week should constantly be:

> “What is Spring actually doing here?”

Start with the container itself: `ApplicationContext`, bean definitions, scopes, lifecycle, constructor injection, proxies, `@Configuration`, `@Bean`, component scanning and conditional configuration.

Then understand **Spring Boot auto-configuration**. It's one of the biggest differences between being able to use Boot and actually understanding it.

When adding `spring-boot-starter-data-jpa`, for example, be able to roughly explain the chain that results in a datasource, Hibernate/JPA infrastructure, transaction manager and repositories appearing.

Then extend your project with Spring MVC, bean validation, centralized error handling, configuration properties, PostgreSQL/JPA and transactions.

Spend real time on transaction semantics. Know what `@Transactional` actually means, proxy boundaries, propagation, isolation, rollback behavior, self-invocation problems and the danger of holding DB transactions open while making remote calls.

Finish the week with testing: JUnit, Mockito where appropriate, Spring test slices, full `@SpringBootTest` tests and especially **Testcontainers**. Your important database behavior should be tested against a real PostgreSQL container, not an in-memory database pretending to behave like PostgreSQL.

## Week 4: turn it into something you'd review positively at work

Now stop “studying chapters.”

Treat the job service like production software.

Introduce idempotency. Handle retries correctly. Separate retryable from permanent errors. Add timeouts. Think about duplicate job execution. Define transaction boundaries. Decide whether you need optimistic locking. Add structured logs with correlation/job IDs. Add Spring Boot Actuator and metrics. Add health/readiness endpoints.

Then deliberately break it.

Kill PostgreSQL. Make the downstream service respond slowly. Throw exceptions halfway through transactions. Submit 10,000 jobs. Cancel running tasks. Make two workers compete for the same work. Look at thread dumps and metrics.

That process will teach you considerably more Java/Spring than another 20 hours of videos.

**Worker recovery exercise.** Use a test downstream service that records an external effect. Stop a worker immediately after the downstream service applies the effect and before the worker records success in PostgreSQL. Let the lease expire and have a second worker reclaim the job. Check that the job reaches `SUCCEEDED` and that the downstream service records exactly one effect across both attempts. Use the same idempotency key on both calls and explain why the lease alone cannot prevent a repeated external effect.

Finish with two refactoring days where you examine every abstraction and ask whether it earns its existence.

---

### What I would read

Keep the resource set small. Use **official Java documentation/JEPs and dev.java** for modern features, *Effective Java* for language/API design principles, and the **Spring reference documentation** rather than depending primarily on courses.

For concurrency, older classics remain valuable for fundamentals, but supplement them with current material on virtual threads because the concurrency landscape has changed substantially.

And I would read source code occasionally. `ArrayList`, `HashMap`, `ConcurrentHashMap`, a Collector or two, then some Spring auto-configuration. You don't need to understand every line; getting comfortable navigating JDK/framework source is itself a valuable Java skill.

## What about Java certification?

**For you: yes, potentially — but I would use it as a forcing function rather than as the main objective.**

Oracle now offers the **Java SE 25 Developer Professional** certification alongside SE 21, 17, etc. ([Oracle][4]) The previous Java 21 exam covers a surprisingly broad range—generics, streams, concurrency, I/O, modules, object-oriented and functional programming—so certification preparation can be an effective mechanism for discovering language blind spots. ([Learn Oracle][5])

Given your PhD and existing engineering experience, though, I would rank the outcomes roughly like this:

**deep Java knowledge + substantial Spring project > ability to discuss design/JVM/concurrency intelligently > certification.**

For junior developers, certification can help establish credibility. For an experienced engineer, I would not expect an Oracle badge to transform a CV. But **OCP is unusually compatible with your particular goal**, because you explicitly want to master all those annoying language details that experienced developers often never systematically study.

So my recommendation would be: **study for mastery during this month without making the exam the goal. At the end of Week 3, take a Java 25 OCP mock exam.** If you're scoring reasonably well, spend another 2–4 weeks closing the certification-specific gaps and sit the exam. The current Java 25 certification is `1Z0-831`; Oracle's certification catalog lists Java SE 25 Developer Professional, and current OCP 25 study material is already available. ([Oracle][4])

That way the certificate becomes a useful by-product of your learning rather than distorting the learning itself.

One additional point: **do not spend the entire month on Spring Boot.** I'd make the split roughly **55% Java/JVM, 35% Spring, 10% architecture/testing/tooling**. Once your Java becomes strong again, Spring is much easier to reason about.

If you want, the next useful step is for me to turn this into a **Day 1 → Day 30 curriculum with exact topics, exercises, reading, coding assignments and checkpoints for every day**, using the distributed-job service as the continuous project. That would give you something you can literally start following tomorrow.

[1]: https://spring.io/projects/spring-boot/?utm_source=chatgpt.com "Spring Boot"
[2]: https://openjdk.org/jeps/444?utm_source=chatgpt.com "JEP 444: Virtual Threads"
[3]: https://cr.openjdk.org/~prr/8357176/api/java.base/java/util/concurrent/StructuredTaskScope.html?utm_source=chatgpt.com "StructuredTaskScope (Java SE 25 & JDK 25 [ad-hoc build])"
[4]: https://www.oracle.com/it/education/certification/?utm_source=chatgpt.com "Oracle Certification | Oracle Italia"
[5]: https://learn.oracle.com/ols/learning-path/become-a-java-se-21-developer/117252/138845?utm_source=chatgpt.com "Become a Java SE 21 Developer | Learn Oracle | Oracle Training and Certification"


# Day by day plan for the first week

Perfect. For Week 1, I’d make the goal very concrete: **refresh the fundamentals at an expert level and get comfortable with modern Java idioms again**. This week is less about Spring and more about rebuilding confidence in the language itself.

Assume about **2–2.5 hours on weekdays** and **3 hours on the weekend**.

## Week 1 — Modern Java fluency

| Day   | Main focus                                | Outcome                                                               |
| ----- | ----------------------------------------- | --------------------------------------------------------------------- |
| Day 1 | Object model, equality, immutability      | Write robust domain objects and explain Java object semantics clearly |
| Day 2 | Generics and type system                  | Be comfortable with bounds, wildcards, PECS, erasure                  |
| Day 3 | Records, sealed classes, pattern matching | Model domains using modern Java                                       |
| Day 4 | Lambdas and functional interfaces         | Understand functional-style Java beyond syntax                        |
| Day 5 | Streams and collectors                    | Write and critique nontrivial stream pipelines                        |
| Day 6 | Exceptions, Optional, Date/Time, NIO      | Strengthen standard-library fluency                                   |
| Day 7 | Consolidation + mini-project              | Integrate everything without tutorials                                |

---

## Day 1 — Java object model, equality and immutability

### Study — ~45 minutes

Refresh these carefully:

* `Object`
* reference equality vs logical equality
* `equals()`
* `hashCode()`
* `toString()`
* object identity
* constructor execution
* field initialization order
* `final`
* immutable objects
* defensive copying
* inheritance vs composition
* interfaces and default methods

Spend extra time on the **contract between `equals()` and `hashCode()`**.

You should be able to explain why this is dangerous:

```java
var key = new MutableUser("123", "Alice");

Map<MutableUser, String> map = new HashMap<>();
map.put(key, "admin");

key.setId("456");
```

Ask yourself what happens if `id` participates in `hashCode()`.

### Coding — ~60 minutes

Create the initial domain for the month-long project:

```text
distributed-job-service/
```

Start without Spring.

Create:

```java
JobId
Job
JobStatus
JobResult
JobFailure
```

Make these strongly immutable.

For example:

```java
public record JobId(UUID value) {

    public JobId {
        Objects.requireNonNull(value);
    }

    public static JobId random() {
        return new JobId(UUID.randomUUID());
    }
}
```

Experiment with both normal classes and records.

### Exercise

Implement `Job` first as a normal immutable class.

Then rewrite it as a `record`.

Compare:

* generated methods
* validation
* representation
* readability
* whether record equality is appropriate for the domain

### End-of-day test

Without looking anything up, explain:

> Why must equal objects have equal hash codes, but objects with equal hash codes don't necessarily have to be equal?

If that answer is completely natural, Day 1 is done.

---

# Day 2 — Generics deeply

This is one of the highest-value days.

### Study — ~60 minutes

Cover:

```java
class Box<T>
```

Generic methods:

```java
static <T> T first(List<T> values)
```

Bounds:

```java
<T extends Comparable<T>>
```

Wildcards:

```java
List<?>
List<? extends Number>
List<? super Integer>
```

And especially:

**PECS**

> Producer extends, Consumer super.

Understand why this doesn't compile:

```java
List<Integer> integers = List.of(1, 2, 3);
List<Number> numbers = integers;
```

Also investigate:

* invariance
* covariance conceptually
* contravariance conceptually
* type inference
* type erasure
* raw types
* bridge methods
* generic arrays
* heap pollution

### Coding — ~60 minutes

Write:

```java
interface JobProcessor<T extends JobPayload> {

    JobResult process(T payload);

}
```

Then create several payload types.

For example:

```java
EmailJob
ReportJob
DataProcessingJob
```

Now implement something like:

```java
static <T> void processAll(
    List<? extends T> jobs,
    Consumer<? super T> processor
)
```

Play with it until the wildcard rules feel intuitive rather than memorized.

### Challenge

Explain why:

```java
List<? extends Number>
```

allows:

```java
Number n = list.get(0);
```

but generally doesn't allow:

```java
list.add(10);
```

Then explain why:

```java
List<? super Integer>
```

allows:

```java
list.add(10);
```

but retrieving produces only:

```java
Object value = list.get(0);
```

If you can explain that from the compiler's point of view, you've got it.

---

# Day 3 — Modern domain modeling

Now use the language features that changed significantly over the last several Java releases.

### Study — ~45 minutes

Focus on:

* records
* compact constructors
* sealed interfaces/classes
* pattern matching for `instanceof`
* pattern matching in `switch`
* switch expressions
* text blocks

Start modeling outcomes as algebraic-style types:

```java
sealed interface JobResult
        permits JobSuccess, JobFailure, JobTimeout {
}
```

Then:

```java
record JobSuccess(
    JobId jobId,
    Duration duration
) implements JobResult {}
```

### Coding — ~75 minutes

Write:

```java
String describe(JobResult result)
```

using modern pattern matching.

Something conceptually like:

```java
return switch (result) {
    case JobSuccess success ->
        "Completed in " + success.duration();

    case JobFailure failure ->
        "Failed: " + failure.reason();

    case JobTimeout timeout ->
        "Timeout after " + timeout.duration();
};
```

Notice something important here.

Because the hierarchy is sealed, the compiler can reason about exhaustiveness.

That's a powerful modeling tool.

### Design exercise

Model:

```text
JobCommand
```

as a sealed hierarchy:

```text
SubmitJob
CancelJob
RetryJob
```

Compare that against:

```java
class JobCommand {
    CommandType type;
    ...
}
```

Think about which design prevents invalid states more effectively.

---

# Day 4 — Lambdas and functional interfaces

This is where Java starts feeling very different from Java 7-era code.

### Study — ~45 minutes

Cover:

```java
Predicate<T>
Function<T,R>
Consumer<T>
Supplier<T>
UnaryOperator<T>
BinaryOperator<T>
```

Understand lambda capture.

For example:

```java
int threshold = 10;

Predicate<Job> expensive =
    job -> job.cost() > threshold;
```

Understand why captured local variables must be effectively final.

Also study:

* method references
* function composition
* pure-ish functions
* side effects
* closures
* higher-order functions

### Coding — ~75 minutes

Create a processing pipeline:

```java
JobValidator
JobTransformer
JobProcessor
```

But make some of them functions instead of classes.

For example:

```java
Predicate<Job> isValid;
Function<Job, Job> normalize;
Consumer<Job> logger;
```

Then compose behaviors.

Try:

```java
Predicate<Job> executable =
    hasPayload
        .and(notCancelled)
        .and(notExpired);
```

### Important reflection

Ask:

> When is a lambda better than a Strategy class?

And conversely:

> When does a named class communicate intent better?

Good Java isn't maximizing lambdas.

It's using them where they remove ceremony.

---

# Day 5 — Streams properly

Most developers know Streams superficially.

Your objective should be to know when they're elegant and when they're awful.

### Study — ~45 minutes

Review:

```java
filter
map
flatMap
distinct
sorted
limit
skip
reduce
collect
```

Then go further:

```java
Collectors.groupingBy()
Collectors.partitioningBy()
Collectors.mapping()
Collectors.flatMapping()
Collectors.toMap()
```

Study lazy evaluation.

For example:

```java
jobs.stream()
    .filter(...)
    .map(...)
    .findFirst();
```

Understand why every element might not be processed.

### Coding — ~90 minutes

Generate maybe 1,000 fake jobs.

Answer questions such as:

```text
Jobs grouped by status

Average execution time by job type

Top 10 longest jobs

Failure percentage per job type

Jobs submitted during the last hour

Number of failures grouped by error category
```

Do each exercise once with Streams.

Then choose two and rewrite them imperatively.

Compare readability.

### Very important exercise

Find a case where this:

```java
jobs.stream()
    ...
    ...
    ...
    ...
    ...
```

becomes worse than a simple loop.

That is part of learning Streams.

---

# Day 6 — Java standard library proficiency

This is intentionally broad.

Spend approximately 3 hours.

### Exceptions

Review checked vs unchecked exceptions.

Create something like:

```java
JobExecutionException
TransientJobException
PermanentJobException
```

Think carefully about which failures callers should reasonably recover from.

Avoid huge exception hierarchies.

### Optional

Study good usage:

```java
Optional<Job> find(JobId id)
```

and questionable usage:

```java
class Job {
    Optional<String> description;
}
```

Understand:

```java
map
flatMap
orElse
orElseGet
orElseThrow
ifPresent
```

Especially notice the difference between:

```java
orElse(expensiveOperation())
```

and:

```java
orElseGet(() -> expensiveOperation())
```

### Date/time API

Use:

```java
Instant
Duration
LocalDate
LocalDateTime
ZonedDateTime
ZoneId
```

For your job system, store machine timestamps as:

```java
Instant
```

rather than casually using `LocalDateTime`.

Practice converting between them.

### Files and NIO

Use:

```java
Path
Files
```

instead of legacy `File`.

Create a simple persistence implementation:

```java
JobRepository
```

that serializes jobs to a local file.

It doesn't need to be production quality.

The point is API familiarity.

---

# Day 7 — Consolidation day

No new topics.

This is important.

Spend around 3 hours building something entirely from memory.

Create a command-line version of:

```text
Distributed Job Manager
```

It should support commands conceptually like:

```text
submit
list
status
cancel
retry
stats
```

For example:

```text
> submit report
Job 5f30... created

> list

ID       TYPE      STATUS
5f30     REPORT    PENDING
d91a     EMAIL     SUCCESS

> stats

Total:       42
Successful:  35
Failed:       5
Pending:      2
```

Try to incorporate:

```text
records
sealed interfaces
pattern matching
generics
lambdas
streams
Optional
Instant
Duration
exceptions
```

Don't add Spring.

Don't add Hibernate.

Don't add Docker.

This week is about **Java itself**.

### Final Week-1 challenge

At the end of Sunday, open an empty editor and implement from memory:

```java
Map<JobStatus, Long> countByStatus(List<Job> jobs)
```

Then implement:

```java
Map<JobType, Double> averageDurationByType(
    List<Job> jobs
)
```

Then model:

```text
JobResult =
    Success
    Failure
    Timeout
    Cancelled
```

using a sealed hierarchy.

Finally explain verbally, without notes:

```text
Why is List<String> not a subtype of List<Object>?

What's the difference between ? extends T and ? super T?

When must equals() and hashCode() be overridden together?

Why are records useful but not automatically appropriate for every entity?

What does effectively final mean?

Why is flatMap called flatMap?

When is Optional inappropriate?

When should you prefer a loop to a Stream?
```

If you can answer those comfortably and the CLI application feels natural to write, **Week 1 has succeeded**.

One thing I'd strongly recommend: keep a file called `java-gaps.md`. Every time you encounter something where your reaction is *“I know this, but I can't precisely explain it”*, write it there. Those are exactly the gaps we want to eliminate over this month.

For Week 2, I'd then move much deeper: **Java Memory Model → threads → `volatile` → locks/atomics → executors → `CompletableFuture` → virtual threads → JVM/JIT/GC → profiling**, which I suspect will be the most interesting week given your distributed-systems background.


# Day One in Details

Yes. For this project, I’d make Day 1 slightly longer because we’re also establishing the engineering environment and the architectural foundation. After that, the daily work can stay around the 2–2.5 hour target.

The repository should ultimately be something you’d be comfortable putting at the top of a job application—not because it has fifty technologies, but because an experienced engineer can look at it and see deliberate decisions, good Java, good tests, concurrency awareness, Spring competence, and clear documentation.

As of September 2026, I recommend **Java 25 LTS + Spring Boot 4.1.1 + Maven 3.9.x**. Spring Boot 4.1.1 supports Java through Java 26, but I prefer Java 25 here because it is the current LTS and makes more sense for a portfolio production project. ([Oracle][1]) Maven 3.9.16 is currently the recommended Maven 3 release. ([Apache Maven][2])

# 0. What we're going to build

Let's call the repository:

```text
distributed-job-platform
```

A deliberately boring descriptive name is better for GitHub than something whose purpose isn't obvious.

By the end of the month, the conceptual architecture will be:

```text
                         ┌──────────────────────┐
                         │       Client         │
                         │ curl / UI / another  │
                         │       service        │
                         └──────────┬───────────┘
                                    │ HTTP
                                    ▼
                    ┌───────────────────────────┐
                    │          JOB API          │
                    │                           │
                    │ Spring Boot               │
                    │ REST + Validation         │
                    │ Security                  │
                    │ Application use cases     │
                    └─────────────┬─────────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │    PostgreSQL    │
                         │                  │
                         │ jobs             │
                         │ attempts         │
                         │ job_events       │
                         └────────┬─────────┘
                                  │
                                  │ claim jobs
                                  │ atomically
                                  ▼
                    ┌───────────────────────────┐
                    │        JOB WORKER         │
                    │                           │
                    │ Spring Boot               │
                    │ polling / claiming        │
                    │ virtual threads           │
                    │ retry + timeout           │
                    │ job handlers              │
                    └─────────────┬─────────────┘
                                  │
                         execute job handlers
                                  │
                                  ▼
                    ┌───────────────────────────┐
                    │ External / demo services  │
                    └───────────────────────────┘


          API + Worker
                │
                ├──── metrics
                ├──── logs
                ├──── traces
                ▼
        Actuator / Micrometer
```

The important architectural choice is that **PostgreSQL will initially be both the source of truth and the durable job queue**.

We deliberately won't immediately introduce Kafka or RabbitMQ.

Why? Because it gives us interesting problems to solve in Java and SQL:

```text
multiple workers
     ↓
concurrent claiming
     ↓
FOR UPDATE SKIP LOCKED
     ↓
leases / lock expiration
     ↓
worker crashes
     ↓
retry
     ↓
idempotency
     ↓
duplicate execution
     ↓
transaction boundaries
```

Those are excellent interview topics.

Later, we can have an optional extension where you implement a broker-backed version and discuss the trade-offs.

---

# 1. The eventual repository structure

I want the architecture to be **hexagonal-ish without becoming architecture astronautics**.

Eventually:

```text
distributed-job-platform/
│
├── job-domain/
│   └── Pure Java domain
│
├── job-application/
│   └── Use cases + ports
│
├── job-infrastructure/
│   ├── PostgreSQL
│   ├── Spring Data / JDBC
│   ├── external clients
│   └── configuration
│
├── job-api/
│   └── Spring Boot REST application
│
├── job-worker/
│   └── Spring Boot worker application
│
├── docs/
│   ├── architecture/
│   └── adr/
│
├── docker/
│
├── compose.yaml
├── pom.xml
├── README.md
├── LICENSE
└── .github/
    └── workflows/
        └── build.yml
```

The dependency direction matters:

```text
                   domain
                     ▲
                     │
                application
                 ▲       ▲
                 │       │
        infrastructure   │
              ▲          │
              │          │
             api       worker
```

The rule will be:

```text
domain knows NOTHING about Spring
domain knows NOTHING about PostgreSQL
domain knows NOTHING about REST
domain knows NOTHING about JSON
```

That is important.

For example, we will **not** write:

```java
@Entity
public class Job {
```

inside our domain model.

A persistence model may eventually exist separately.

That separation will also give us an excuse to use **ArchUnit** later to enforce architecture rules automatically.

---

# 2. The job lifecycle

Our eventual domain state machine will probably look roughly like this:

```text
                  ┌─────────┐
                  │ QUEUED  │
                  └────┬────┘
                       │ claim
                       ▼
                  ┌─────────┐
              ┌──▶│ RUNNING │───────┐
              │   └─────────┘       │
              │        │            │
           retry       │            │
              │     success       permanent
              │        │          failure
              │        ▼            │
       ┌────────────┐ SUCCESS       ▼
       │ RETRY_WAIT │             FAILED
       └──────┬─────┘
              │
        nextAttemptAt
              │
              └──────────────▶ RUNNING


QUEUED / RETRY_WAIT ───────────────▶ CANCELLED
```

The worker will eventually do something conceptually like:

```text
claim jobs
    ↓
mark RUNNING
    ↓
execute
    ↓
    ├─ success ───────→ SUCCEEDED
    │
    ├─ transient error → RETRY_WAIT
    │
    └─ permanent error → FAILED
```

And a worker crash should not permanently lose a job.

We'll eventually implement a lease concept:

```text
locked_by
locked_until
```

If worker A dies, another worker eventually sees:

```text
locked_until < now()
```

and can recover the job.

That's where your distributed-systems background can make this project considerably more interesting than typical portfolio projects.

---

# 3. Tooling setup

For the project environment I recommend:

| Tool                  | Purpose                               |
| --------------------- | ------------------------------------- |
| Java 25 Temurin       | JDK                                   |
| Maven + Maven Wrapper | builds                                |
| Git                   | version control                       |
| GitHub                | public repository + CI                |
| IntelliJ IDEA         | IDE                                   |
| Docker                | PostgreSQL/Testcontainers/local stack |
| JUnit                 | testing                               |
| AssertJ               | assertions                            |
| Mockito               | mocking where justified               |
| Testcontainers        | integration tests                     |
| PostgreSQL            | database                              |
| Flyway                | schema migrations                     |
| Spring Boot           | framework                             |
| ArchUnit              | architecture tests                    |
| JaCoCo                | test coverage                         |
| Spotless              | formatting                            |
| Actuator/Micrometer   | observability                         |
| Prometheus/Grafana    | optional local observability          |
| GitHub Actions        | CI                                    |

Don't install PostgreSQL, Prometheus or Grafana directly.

We'll run infrastructure in containers.

---

# 4. Install Java

For macOS/Linux/WSL, I'd use SDKMAN.

SDKMAN supports macOS, Linux and WSL, and currently exposes Temurin 25.0.4. ([SDKMAN!][3])

Install SDKMAN:

```bash
curl -s "https://get.sdkman.io" | bash

source "$HOME/.sdkman/bin/sdkman-init.sh"
```

Then:

```bash
sdk install java 25.0.4-tem
sdk install maven 3.9.16
```

Verify:

```bash
java --version
javac --version
mvn --version
```

You want something equivalent to:

```text
java 25...
javac 25...
Apache Maven 3.9.16
```

SDKMAN officially supports installing Maven this way. ([SDKMAN!][4])

If you're using native Windows rather than WSL, install Temurin 25 directly and use PowerShell. The Maven Wrapper we'll commit means Maven does not need to remain a permanent machine dependency.

---

# 5. Install Docker

Install Docker Desktop or Docker Engine + Compose.

Verify:

```bash
docker --version
docker compose version
```

Also verify:

```bash
docker run --rm hello-world
```

We won't need Docker during today's Java exercises, but Testcontainers will need it later.

---

# 6. Create the Git repository

Do this locally:

```bash
mkdir distributed-job-platform
cd distributed-job-platform

git init -b main

mkdir -p docs/adr
mkdir -p job-domain/src/main/java
mkdir -p job-domain/src/test/java
mkdir -p .github/workflows
```

If you use GitHub CLI:

```bash
gh repo create distributed-job-platform \
  --public \
  --source=. \
  --remote=origin
```

Otherwise just create an empty public GitHub repository and add the remote normally.

---

# 7. Use Maven, not Gradle

Both are perfectly valid.

For this particular portfolio I'd choose **Maven**.

Not because Maven is inherently better, but because:

```text
less build-language cleverness
more declarative
ubiquitous in enterprise Java
very recognizable to reviewers
excellent Spring support
```

The project will contain its own Maven Wrapper, so later the only command anyone needs is:

```bash
./mvnw verify
```

The Maven project itself controls which Maven version is used. That's precisely what the wrapper is designed for. ([Apache Maven][5])

---

# 8. Root `pom.xml`

Create:

```text
pom.xml
```

with:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="
             http://maven.apache.org/POM/4.0.0
             https://maven.apache.org/xsd/maven-4.0.0.xsd">

    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>4.1.1</version>
        <relativePath/>
    </parent>

    <groupId>io.github.YOUR_GITHUB_USERNAME</groupId>
    <artifactId>distributed-job-platform</artifactId>
    <version>0.1.0-SNAPSHOT</version>
    <packaging>pom</packaging>

    <name>Distributed Job Platform</name>
    <description>
        A durable distributed job execution platform built with modern Java and Spring Boot.
    </description>

    <properties>
        <java.version>25</java.version>
    </properties>

    <modules>
        <module>job-domain</module>
    </modules>

</project>
```

Replace:

```text
YOUR_GITHUB_USERNAME
```

with yours.

We're already using the Spring Boot parent for dependency/version management, but **there will be zero Spring code in Day 1**.

Spring Boot 4.1.1 is the current stable release and supports Java 17–26. ([Home][6])

---

# 9. Domain module POM

Create:

```text
job-domain/pom.xml
```

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="
             http://maven.apache.org/POM/4.0.0
             https://maven.apache.org/xsd/maven-4.0.0.xsd">

    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>io.github.YOUR_GITHUB_USERNAME</groupId>
        <artifactId>distributed-job-platform</artifactId>
        <version>0.1.0-SNAPSHOT</version>
    </parent>

    <artifactId>job-domain</artifactId>

    <dependencies>

        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <scope>test</scope>
        </dependency>

        <dependency>
            <groupId>org.assertj</groupId>
            <artifactId>assertj-core</artifactId>
            <scope>test</scope>
        </dependency>

    </dependencies>

</project>
```

Again, no Spring dependency.

That is intentional.

---

# 10. Add Maven Wrapper

From the repository root:

```bash
mvn wrapper:wrapper -Dmaven=3.9.16
```

Then:

```bash
chmod +x mvnw
```

Test:

```bash
./mvnw verify
```

From this moment onward, use:

```bash
./mvnw
```

rather than:

```bash
mvn
```

when working on the repository.

---

# 11. Add CI immediately

Create:

```text
.github/workflows/build.yml
```

```yaml
name: Build

on:
  push:
    branches: [main]
  pull_request:

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v6

      - name: Set up Java
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '25'
          cache: maven

      - name: Build
        run: ./mvnw --batch-mode verify
```

GitHub's own documentation recommends `setup-java` and supports Maven dependency caching directly through it. ([GitHub Docs][7])

Now every commit immediately demonstrates:

```text
clone
→ obtain correct Java
→ obtain Maven dependencies
→ compile
→ run tests
→ verify
```

That green checkmark matters on a public portfolio project.

---

# 12. Initial GitHub hygiene

Create:

```text
README.md
LICENSE
.gitignore
.editorconfig
docs/adr/README.md
```

For `.gitignore`:

```gitignore
target/

.idea/
*.iml

.vscode/

.DS_Store

.env
.env.*

*.log
```

Do **not** ignore:

```text
.mvn/
mvnw
mvnw.cmd
```

Those belong in Git.

For the license, I'd use MIT or Apache 2.0. Apache 2.0 feels quite natural for this sort of software project.

Your README will eventually be extremely important. I want it to have:

```text
Problem
Architecture
Design goals
Getting started
API
Job lifecycle
Concurrency model
Failure model
Testing strategy
Observability
Performance
Architecture decisions
Trade-offs / limitations
Future work
```

A senior engineer reading the README should understand your reasoning before opening the source.

---

# 13. Architecture Decision Records

We're also going to maintain ADRs.

For example:

```text
docs/adr/
    0001-use-java-25.md
    0002-use-modular-hexagonal-architecture.md
    0003-use-postgresql-as-durable-job-queue.md
```

An ADR doesn't have to be long:

```text
# ADR 0003 — PostgreSQL-backed job queue

## Context

We need durable distributed job claiming.

## Decision

PostgreSQL will initially serve as both persistence
and job coordination mechanism.

Workers will atomically claim available work using
row-level locking and SKIP LOCKED.

## Consequences

Positive:
- simple operational model
- strong transactional semantics
- fewer infrastructure dependencies

Negative:
- database becomes coordination bottleneck
- less suitable for very high throughput than
  dedicated message brokers
- requires careful polling and indexing

## Alternatives

Kafka
RabbitMQ
Redis Streams
SQS
```

This is **very good portfolio material**.

It demonstrates that architecture was intentional.

---

# Day 1 proper

Now we start studying Java.

Today's goal is:

> **Understand precisely what a Java object is, what object identity means, how equality works, how construction works, and how to design immutable/value-oriented objects correctly.**

I'd spend approximately:

```text
Setup                         45–60 min
Theory + reading              60 min
Coding                        90 min
Experiments                   30 min
Review                        15 min
```

So Day 1 is closer to 4 hours because of repository setup.

Normal days will be shorter.

---

# Topic 1 — References, identity and objects

Here's the first mental model to rebuild.

Given:

```java
Job a = new Job(...);
Job b = a;
```

there are not two jobs.

Conceptually:

```text
 a ───┐
      │
      ▼
    ┌───────────────┐
    │   Job object  │
    └───────────────┘
      ▲
      │
 b ───┘
```

`a` contains a **reference**.

`b = a` copies the reference.

It does not copy the object.

The JLS distinguishes primitive values from reference values; an object is a dynamically created class instance or array, while a reference value refers to an object. ([Oracle Docs][8])

That distinction explains an enormous amount of Java behavior.

For example:

```java
var list1 = new ArrayList<String>();
var list2 = list1;

list2.add("hello");

System.out.println(list1);
```

prints:

```text
[hello]
```

because:

```text
list1 ──┐
        ▼
       List
        ▲
list2 ──┘
```

This is **aliasing**.

Immutability is valuable largely because aliasing mutable state makes reasoning harder.

---

# Topic 2 — `Object`

Every ordinary Java class ultimately derives from:

```java
java.lang.Object
```

This gives every object operations including:

```java
equals()
hashCode()
toString()
getClass()
```

plus synchronization-related methods that we'll revisit during the concurrency week.

The important question today is:

> What does "the same object" mean?

Java has two concepts that beginners often blur together:

```java
a == b
```

asks:

> Do these references refer to the same object?

while:

```java
a.equals(b)
```

can ask:

> Should these objects be regarded as logically equivalent?

The default implementation of `Object.equals()` is identity equality: it is true exactly when the references refer to the same object. ([Oracle Docs][9])

Example:

```java
var x = new String("hello");
var y = new String("hello");

System.out.println(x == y);      // false
System.out.println(x.equals(y)); // true
```

The objects are different.

Their values are equivalent.

---

# Topic 3 — `equals()`

An overridden `equals()` must behave as an **equivalence relation**.

It has to be:

```text
reflexive
symmetric
transitive
consistent
false against null
```

That's not merely convention; it is the contract documented by `Object`. ([Oracle Docs][9])

For a value object:

```text
Money(10, EUR)
Money(10, EUR)
```

value equality makes obvious sense.

For an entity:

```text
Customer(id=42, name="Alice")
Customer(id=42, name="Alice Smith")
```

it is less obvious.

Are these:

```text
different values?
```

or:

```text
different representations of the same entity?
```

That's a **domain design decision**, not merely an IDE-generated-method decision.

We'll exploit that distinction in our project.

---

# Topic 4 — `hashCode()`

Suppose:

```java
a.equals(b)
```

is true.

Then Java requires:

```java
a.hashCode() == b.hashCode()
```

The opposite is **not** required.

Two unequal objects may have the same hash code.

The official contract explicitly states both requirements. ([Oracle Docs][9])

This matters because structures such as:

```java
HashMap
HashSet
ConcurrentHashMap
```

use hash codes to find candidate buckets before testing equality.

Conceptually:

```text
key
 ↓
hashCode()
 ↓
bucket
 ↓
equals()
 ↓
matching entry
```

That explains one classic Java bug.

Suppose:

```java
Map<User, String> permissions = new HashMap<>();

User user = new User("123");

permissions.put(user, "ADMIN");

user.setId("999");
```

If `id` participates in:

```java
hashCode()
```

the map may now look for `user` in the wrong bucket.

The object is physically in one place while its current hash says:

> Look somewhere else.

This is why **mutable hash keys are dangerous**.

---

# Topic 5 — `toString()`

`toString()` sounds trivial but is actually part of your debugging interface.

You want:

```java
job.toString()
```

to give useful diagnostic information.

The default is approximately:

```text
ClassName@hash
```

while the API recommends overriding it with something concise and informative. ([Oracle Docs][9])

Two important principles:

```text
toString is for humans
```

and:

```text
toString is NOT serialization
```

Do not make another program depend upon a `toString()` format.

Also don't accidentally dump:

```text
passwords
tokens
private payloads
credentials
```

into logs through `toString()`.

We'll care about that later when adding structured logging.

---

# Topic 6 — `final`

`final` is overloaded in Java.

With:

```java
final class Foo
```

it means:

```text
cannot be subclassed
```

With:

```java
final void foo()
```

it means:

```text
cannot be overridden
```

With:

```java
final Job job
```

it means:

```text
the variable cannot be reassigned
```

The third case does **not** mean the referenced object is immutable.

This:

```java
final List<String> names = new ArrayList<>();

names.add("Alice");
```

is perfectly legal.

You cannot do:

```java
names = anotherList;
```

but you can mutate the existing list.

Mental model:

```text
final reference

names ────────▶ ArrayList
  │                │
cannot move         │
                   can mutate
```

That distinction is extremely important.

---

# Topic 7 — Immutability

An immutable object has no observable state change after construction.

For example:

```java
public final class JobId {

    private final UUID value;

    ...
}
```

If all state is immutable and properly encapsulated, instances can safely be shared without worrying that some unrelated caller changes them.

Immutability becomes especially valuable when we reach concurrency.

Instead of thinking:

> Immutable objects are fashionable.

think:

> Immutable objects eliminate entire categories of possible state transitions.

Less possible state transition means less reasoning.

---

# Topic 8 — Defensive copying

This class looks immutable:

```java
final class Job {

    private final List<String> tags;

    Job(List<String> tags) {
        this.tags = tags;
    }
}
```

but it isn't.

Someone can do:

```java
var tags = new ArrayList<String>();
tags.add("important");

var job = new Job(tags);

tags.add("secret");
```

and silently mutate `job`.

The reference escaped.

Instead:

```java
this.tags = List.copyOf(tags);
```

Now the object owns a stable snapshot.

Likewise, don't return a mutable internal collection.

The concept is:

```text
caller mutable structure
        │
        │ copy
        ▼
domain-owned immutable structure
```

This is defensive copying.

---

# Topic 9 — Construction and initialization

This is one of those topics many experienced Java developers cannot explain precisely.

For conventional object construction, the useful mental model is:

```text
allocate memory
      ↓
fields get default values
      ↓
initialize superclass
      ↓
execute this class's field/instance initializers
      ↓
execute constructor body
```

The specification explicitly states that object fields first receive default values and then constructors and instance initializers execute according to defined ordering rules. ([Oracle Docs][10])

For example:

```java
class Parent {

    Parent() {
        print();
    }

    void print() {
        System.out.println("parent");
    }
}

class Child extends Parent {

    private int number = 42;

    @Override
    void print() {
        System.out.println(number);
    }
}
```

What does:

```java
new Child();
```

print from the parent constructor?

Not:

```text
42
```

but:

```text
0
```

because Java performs dynamic dispatch even during construction, while the child's initializer has not yet executed.

The JLS actually contains essentially this exact example. ([Oracle Docs][10])

This gives us a useful rule:

> Avoid calling overridable methods from constructors.

This is the kind of small detail that separates "I know Java" from "I understand Java."

---

# Topic 10 — Inheritance versus composition

Inheritance expresses:

```text
is-a
```

Composition expresses:

```text
has-a
```

Consider retry behavior.

Bad instinct:

```java
class RetriableJob extends Job {
}
```

Why should retryability be part of the job's type hierarchy?

More flexible:

```java
class Job {

    private final RetryPolicy retryPolicy;

}
```

Now:

```text
Job has a RetryPolicy
```

rather than:

```text
RetriableJob is a Job
```

Composition gives you independently replaceable behavior and usually weaker coupling.

Java supports one superclass but multiple interfaces; unrelated classes can share interface types without sharing an implementation superclass. ([Dev.java][11])

We'll frequently favor:

```text
small interface
+
composition
```

instead of:

```text
deep class hierarchy
```

---

# Topic 11 — Interfaces and default methods

An interface defines a type/contract:

```java
public interface JobPolicy {

    boolean allows(Job job);

}
```

You can have implementations:

```text
RetryPolicy
RateLimitPolicy
DeadlinePolicy
```

Interfaces allow multiple inheritance of type.

Modern Java interfaces can also contain:

```java
default
static
private
```

methods.

A default method lets an interface provide implementation while retaining the ability for implementations to override it. Java has rules for resolving inherited default-method conflicts; a concrete class implementation wins over an interface default, while unrelated conflicting defaults normally require an explicit override. ([Dev.java][12])

Don't interpret that as permission to put half your application logic inside interfaces.

Default methods are best used when behavior is naturally part of the abstraction.

---

# Day 1 reading material

Don't read the entire JLS. Treat it as a reference manual.

Today I would read these in this order.

**1. Dev.java — Object as a Superclass**

Excellent concise treatment of `Object`, equality and hash codes. [Object as a Superclass — Dev.java](https://dev.java/learn/inheritance/objects/?utm_source=chatgpt.com)

**2. Java 25 `Object` API**

Read specifically:

```text
equals()
hashCode()
toString()
getClass()
```

[Java 25 Object API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Object.html?utm_source=chatgpt.com)

**3. JLS Chapter 4**

Read:

```text
4.1
4.3
4.3.1
4.3.2
4.12.2
4.12.4
```

You don't need every detail.

[JLS Chapter 4 — Types, Values and Variables](https://docs.oracle.com/javase/specs/jls/se25/html/jls-4.html?utm_source=chatgpt.com)

**4. JLS §12.5 — Creation of New Class Instances**

Read this one carefully.

It's short enough and surprisingly educational.

[JLS Chapter 12 — Execution](https://docs.oracle.com/javase/specs/jls/se25/html/jls-12.html?utm_source=chatgpt.com)

**5. Dev.java — Inheritance**

[Inheritance — Dev.java](https://dev.java/learn/inheritance/what-is-inheritance/?utm_source=chatgpt.com)

**6. Dev.java — overriding/default methods**

[Overriding and Hiding Methods — Dev.java](https://dev.java/learn/inheritance/overriding/?utm_source=chatgpt.com)

If you own *Effective Java*, today read these items:

```text
Item 10 — Obey the general contract when overriding equals
Item 11 — Always override hashCode when you override equals
Item 17 — Minimize mutability
Item 18 — Favor composition over inheritance
Item 20 — Prefer interfaces to abstract classes
```

That combination is excellent for today's material.

---

# Now the practical part

Create this package:

```text
job-domain/
└── src/
    ├── main/java/
    │   └── io/github/YOUR_USERNAME/jobplatform/domain/
    │
    └── test/java/
        └── io/github/YOUR_USERNAME/jobplatform/domain/
```

We're going to start with exactly three production concepts:

```text
JobId
JobStatus
Job
```

Do **not** make `JobId` a record yet.

Records are Day 3.

Today you should feel the boilerplate that records later remove.

---

# Exercise 1 — `JobId`

Start with this:

```java
package io.github.YOUR_USERNAME.jobplatform.domain;

import java.util.Objects;
import java.util.UUID;

public final class JobId {

    private final UUID value;

    public JobId(UUID value) {
        this.value = Objects.requireNonNull(value);
    }

    public static JobId random() {
        return new JobId(UUID.randomUUID());
    }

    public UUID value() {
        return value;
    }

    @Override
    public boolean equals(Object other) {
        // Your implementation.
        return false;
    }

    @Override
    public int hashCode() {
        // Your implementation.
        return 0;
    }

    @Override
    public String toString() {
        return value.toString();
    }
}
```

Do not let IntelliJ generate `equals()` immediately.

Implement it yourself once.

Think through:

```text
this == other

other == null

runtime type

value comparison
```

Then compare what you wrote with what IntelliJ generates.

---

# Exercise 2 — equality tests

Create:

```java
class JobIdTest {
```

Test at least:

```java
sameValueMeansEqual()
equalObjectsHaveEqualHashes()
differentIdsAreNotEqual()
jobIdIsNotEqualToNull()
jobIdIsNotEqualToUUID()
hashMapLookupWorksWithEquivalentId()
```

This one is particularly important:

```java
@Test
void hashMapLookupWorksWithEquivalentId() {

    UUID value = UUID.randomUUID();

    JobId id1 = new JobId(value);
    JobId id2 = new JobId(value);

    Map<JobId, String> jobs = new HashMap<>();

    jobs.put(id1, "job");

    assertThat(jobs.get(id2))
            .isEqualTo("job");
}
```

Ask yourself:

> How exactly does `HashMap` find that value?

Don't accept "because equals works."

Explain:

```text
hash
→ bucket
→ equals
```

---

# Exercise 3 — deliberately break `HashMap`

Under test code, create a deliberately awful class:

```java
final class MutableKey {

    private String value;

    MutableKey(String value) {
        this.value = value;
    }

    void setValue(String value) {
        this.value = value;
    }

    @Override
    public boolean equals(Object other) {
        ...
    }

    @Override
    public int hashCode() {
        ...
    }
}
```

Then:

```java
@Test
void mutableKeysAreDangerous() {

    var key = new MutableKey("A");

    var map = new HashMap<MutableKey, String>();

    map.put(key, "value");

    key.setValue("B");

    System.out.println(map.get(key));
}
```

Investigate what happens.

Then explain **why**, rather than merely remembering:

> Never use mutable map keys.

---

# Exercise 4 — `JobStatus`

Create:

```java
public enum JobStatus {

    QUEUED,
    RUNNING,
    RETRY_WAIT,
    SUCCEEDED,
    FAILED,
    CANCELLED

}
```

Simple today.

We'll turn these statuses into an actual state machine later.

---

# Exercise 5 — immutable `Job`

Start here:

```java
public final class Job {

    private final JobId id;
    private final String type;
    private final JobStatus status;
    private final List<String> tags;
    private final Map<String, String> metadata;

    public Job(
            JobId id,
            String type,
            JobStatus status,
            List<String> tags,
            Map<String, String> metadata) {

        // Your job:
        // validation
        // defensive copies
    }

    public JobId id() {
        return id;
    }

    public String type() {
        return type;
    }

    public JobStatus status() {
        return status;
    }

    public List<String> tags() {
        return tags;
    }

    public Map<String, String> metadata() {
        return metadata;
    }
}
```

I want you to discover/use:

```java
Objects.requireNonNull(...)
List.copyOf(...)
Map.copyOf(...)
```

rather than manually cloning things.

---

# Exercise 6 — prove that `Job` is immutable

Write:

```java
@Test
void changesToInputCollectionsDoNotChangeJob() {

    var tags = new ArrayList<String>();

    tags.add("important");

    var job = new Job(
            JobId.random(),
            "REPORT",
            JobStatus.QUEUED,
            tags,
            Map.of()
    );

    tags.add("later");

    assertThat(job.tags())
            .containsExactly("important");
}
```

Then also attempt:

```java
job.tags().add("evil");
```

What should happen?

Write a test.

---

# Exercise 7 — make an explicit equality decision

Here's a deliberately difficult question.

Should:

```java
Job job1
Job job2
```

be equal because:

```java
job1.id().equals(job2.id())
```

even if:

```text
job1.status = RUNNING
job2.status = SUCCEEDED
```

?

There isn't a universal answer.

`JobId` is clearly a **value object**.

`Job` is closer to an **entity/aggregate**.

For now my recommendation is:

> **Do not override `Job.equals()` yet.**

Leave identity equality.

Document the decision.

Add:

```text
docs/adr/0004-job-equality-semantics.md
```

Write maybe six sentences explaining:

```text
JobId has value equality.

Job currently retains Object identity equality.

We will reconsider aggregate equality after defining
the persistence/state-transition model.
```

That kind of discipline is much more interesting than blindly generating `equals()` everywhere.

---

# Exercise 8 — construction order experiment

Create a little lab test:

```java
class Parent {

    Parent() {
        printValue();
    }

    void printValue() {
        System.out.println("parent");
    }
}

class Child extends Parent {

    private int value = 42;

    @Override
    void printValue() {
        System.out.println(value);
    }
}
```

Then:

```java
new Child();
```

Before running it, write down what you expect.

Then run it.

Then explain the result.

Finally answer:

> Why is invoking overridable methods from constructors risky?

---

# Exercise 9 — composition

Create:

```java
public final class RetryPolicy {

    private final int maxAttempts;

    public RetryPolicy(int maxAttempts) {

        if (maxAttempts < 1) {
            throw new IllegalArgumentException(
                    "maxAttempts must be positive"
            );
        }

        this.maxAttempts = maxAttempts;
    }

    public int maxAttempts() {
        return maxAttempts;
    }
}
```

Add:

```java
RetryPolicy
```

to `Job`.

Don't create:

```java
RetriableJob extends Job
```

The model should say:

```text
Job HAS a RetryPolicy
```

not:

```text
RetriableJob IS a special kind of Job
```

---

# Exercise 10 — tiny interface

Create:

```java
public interface JobPolicy {

    boolean allows(Job job);

    default void validate(Job job) {
        if (!allows(job)) {
            throw new IllegalStateException(
                    "Job rejected by policy"
            );
        }
    }
}
```

Then implement:

```java
final class QueuedJobPolicy implements JobPolicy {

    @Override
    public boolean allows(Job job) {
        return job.status() == JobStatus.QUEUED;
    }
}
```

This isn't supposed to survive into the final architecture necessarily.

It's an experiment.

Ask yourself:

```text
Does validate() naturally belong to JobPolicy?

Is this default useful?

Is it merely clever?

Would a normal helper be clearer?
```

We're training architectural judgment, not merely syntax.

---

# First project milestone

At the end of Day 1 this should work:

```bash
./mvnw clean verify
```

and produce:

```text
BUILD SUCCESS
```

Your project should roughly contain:

```text
distributed-job-platform/
│
├── job-domain/
│   ├── pom.xml
│   └── src/
│       ├── main/java/...
│       │   ├── Job.java
│       │   ├── JobId.java
│       │   ├── JobStatus.java
│       │   ├── RetryPolicy.java
│       │   └── JobPolicy.java
│       │
│       └── test/java/...
│           ├── JobIdTest.java
│           ├── JobTest.java
│           └── InitializationOrderTest.java
│
├── docs/
│   └── adr/
│       ├── 0001-use-java-25.md
│       └── 0004-job-equality-semantics.md
│
├── .github/workflows/build.yml
├── .mvn/
├── mvnw
├── mvnw.cmd
├── pom.xml
├── README.md
├── LICENSE
└── .gitignore
```

Then commit it.

Something like:

```bash
git add .

git commit -m "chore: bootstrap Java 25 project"

git push -u origin main
```

I would then make the domain work a separate commit:

```bash
git commit -m "feat(domain): introduce immutable job model"
```

Good commit history is also part of the portfolio.

---

# Your Day 1 self-test

At the end, you should be able to answer these without searching:

| Question                                       | You should be able to explain                           |
| ---------------------------------------------- | ------------------------------------------------------- |
| `==` vs `equals()`                             | identity vs logical equality                            |
| Why override `hashCode()`?                     | equal values must hash equally                          |
| Can unequal objects have the same hash?        | yes                                                     |
| Why are mutable map keys dangerous?            | their bucket can effectively change                     |
| Does `final List<T>` mean immutable?           | absolutely not                                          |
| What's defensive copying?                      | prevent mutable aliases from escaping                   |
| Why favor immutable value objects?             | fewer possible state changes and safer sharing          |
| Why avoid overridable methods in constructors? | dynamic dispatch can expose partially initialized state |
| Composition vs inheritance?                    | has-a vs is-a; composition generally couples less       |
| Should every class override `equals()`?        | no; equality semantics are a design decision            |

One subtle point I especially want you to internalize is that `equals()` is **domain modeling**, not boilerplate. The official Java contract tells you *how a valid equality relation must behave*; your model determines *what equality actually means*. ([Oracle Docs][9])

And there's a nice payoff coming: on **Day 3 we'll take `JobId` and some of these immutable types and convert them to records**. Records automatically supply component-based `equals()`, `hashCode()` and `toString()`, among other things, which will make much more sense after you've implemented and tested those semantics manually first. ([Dev.java][13])

For tomorrow's Day 2, I would keep this same repository and go very deep into **generics and the Java type system**, using things such as `JobHandler<P, R>`, typed payloads, bounds and PECS so that the generics exercises directly evolve this architecture rather than being disconnected toy examples.

[1]: https://www.oracle.com/news/announcement/oracle-releases-java-25-2025-09-16/?utm_source=chatgpt.com "Oracle Releases Java 25"
[2]: https://maven.apache.org/download.cgi?utm_source=chatgpt.com "Download Apache Maven – Maven"
[3]: https://sdkman.io/install/?utm_source=chatgpt.com "Installation | SDKMAN! the Software Development Kit Manager"
[4]: https://sdkman.io/sdks/maven/?utm_source=chatgpt.com "Maven (3.9.16) | SDKMAN! the Software Development Kit Manager"
[5]: https://maven.apache.org/tools/wrapper/?utm_source=chatgpt.com "Maven Wrapper – Apache Maven Wrapper"
[6]: https://docs.spring.io/spring-boot/?utm_source=chatgpt.com "Spring Boot :: Spring Boot"
[7]: https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-java-with-maven?utm_source=chatgpt.com "Building and testing Java with Maven - GitHub Docs"
[8]: https://docs.oracle.com/javase/specs/jls/se25/html/jls-4.html "Chapter 4. Types, Values, and Variables"
[9]: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Object.html "Object (Java SE 25 & JDK 25)"
[10]: https://docs.oracle.com/javase/specs/jls/se25/html/jls-12.html "Chapter 12. Execution"
[11]: https://dev.java/learn/inheritance/what-is-inheritance/?utm_source=chatgpt.com "Inheritance - Dev.java"
[12]: https://dev.java/learn/inheritance/overriding/?utm_source=chatgpt.com "Overriding and Hiding Methods - Dev.java"
[13]: https://dev.java/learn/records/?utm_source=chatgpt.com "Using Records to Model Immutable Data - Dev.java"
