export const SWIFT_IOS_QUESTIONS = [
  {
    id: "dev_swift_1",
    category: "swift",
    difficulty: "easy",
    question: "In Swift, what is an Optional variable?",
    code: "var username: String?",
    options: [
      "A variable that can be edited by any thread without a mutex",
      "A type that can hold either a concrete wrapped value or 'nil' (absence of a value)",
      "A deprecated Objective-C memory pointer",
      "A parameter that is automatically garbage collected on app backgrounding",
    ],
    correctAnswer: 1,
    explanation:
      "Swift Optionals explicitly encapsulate the concept of absence. A variable declared with '?' either contains a concrete value or nil, eliminating null-pointer crashes found in C/Objective-C.",
  },
  {
    id: "dev_swift_2",
    category: "swift",
    difficulty: "medium",
    question:
      "In SwiftUI, what is the fundamental difference between a Struct View and a Class?",
    options: [
      "Structs are reference types; Classes are value types",
      "SwiftUI Views are value types (Structs) allocated on the stack with zero reference-counting overhead, making recreation extremely fast",
      "Structs cannot have properties or methods in Swift",
      "Classes are required for all UI components in modern iOS 17+",
    ],
    correctAnswer: 1,
    explanation:
      "SwiftUI views are lightweight value-type structs. Because they live on the stack and have no reference-counting overhead, SwiftUI can continuously create and discard them with negligible performance cost.",
  },
  {
    id: "dev_swift_3",
    category: "swift",
    difficulty: "hard",
    question:
      "What is Automatic Reference Counting (ARC) and why do Swift developers use 'weak' references in closures?",
    code: "{ [weak self] in\n  self?.updateUI()\n}",
    options: [
      "To prevent retain cycles (strong reference cycles) that cause memory leaks",
      "To speed up the app's Core Animation GPU rendering",
      "To allow the closure to execute in kernel space",
      "To enable background audio playback when the iPhone screen is locked",
    ],
    correctAnswer: 0,
    explanation:
      "ARC automatically tracks and manages app memory. If two objects hold strong references to each other, their reference counts never reach zero, causing a retain cycle (memory leak). Declaring '[weak self]' breaks the cycle.",
  },
  {
    id: "dev_swift_4",
    category: "swift",
    difficulty: "medium",
    question: "What is the role of '@State' in SwiftUI?",
    options: [
      "To save data permanently into Apple iCloud Key-Value store",
      "To create a source of truth owned by the View that automatically triggers a re-render when mutated",
      "To declare global application state across all user devices",
      "To convert a View into a UIKit UIViewController",
    ],
    correctAnswer: 1,
    explanation:
      "@State is a property wrapper used to manage private, local state within a SwiftUI view. When the state property mutates, SwiftUI automatically invalidates and recomputes the view hierarchy.",
  },
  {
    id: "dev_swift_5",
    category: "swift",
    difficulty: "hard",
    question:
      "What does the '@MainActor' attribute designate in modern Swift Concurrency?",
    options: [
      "It designates the lead actor in AVPlayer video rendering",
      "It ensures that a class, method, or property is guaranteed to execute on the main thread (UI thread)",
      "It marks the entry point of the iOS app bundle in Info.plist",
      "It prevents other apps from accessing the clipboard",
    ],
    correctAnswer: 1,
    explanation:
      "@MainActor is a global actor that ensures any tagged code executes strictly on the main dispatch queue. This guarantees thread safety for all UI updates and prevents background thread UI glitches.",
  },

  // ── NEW QUESTIONS ──────────────────────────────────────────────────────────

  {
    id: "dev_swift_6",
    category: "swift",
    difficulty: "hard",
    question:
      "What is a Swift Actor and what problem does it solve compared to a regular class?",
    code: "actor BankAccount {\n  var balance: Double = 0\n  func deposit(_ amount: Double) {\n    balance += amount\n  }\n}",
    options: [
      "Actors are identical to classes but support multiple inheritance",
      "Actors are reference types that serialise access to their state, eliminating data races without manual locking",
      "Actors replace closures for asynchronous callbacks on the main thread only",
      "Actors are value types stored on the heap to improve cache locality",
    ],
    correctAnswer: 1,
    explanation:
      "Swift Actors are a reference type with an implicit serial executor that ensures only one task accesses the actor's mutable state at a time, making data-race safety a compiler-enforced guarantee rather than a runtime gamble.",
  },
  {
    id: "dev_swift_7",
    category: "swift",
    difficulty: "medium",
    question:
      "Which SwiftUI property wrapper should you use to store an ObservableObject that your view OWNS and creates itself?",
    options: [
      "@ObservedObject",
      "@EnvironmentObject",
      "@StateObject",
      "@Binding",
    ],
    correctAnswer: 2,
    explanation:
      "@StateObject tells SwiftUI that this view owns the object's lifetime. Unlike @ObservedObject, it is instantiated only once per view identity and survives re-renders, preventing accidental re-creation on each update.",
  },
  {
    id: "dev_swift_8",
    category: "swift",
    difficulty: "medium",
    question:
      "What is the key difference between @ObservedObject and @EnvironmentObject in SwiftUI?",
    options: [
      "@ObservedObject is for local state; @EnvironmentObject is for view-scoped constants",
      "@ObservedObject requires explicit passing through every view initialiser; @EnvironmentObject is injected into the environment and accessed implicitly by any descendant",
      "@EnvironmentObject cannot conform to ObservableObject",
      "They are identical wrappers with different naming conventions",
    ],
    correctAnswer: 1,
    explanation:
      "@EnvironmentObject lets you skip prop-drilling by injecting a shared model into the SwiftUI environment with .environmentObject(), where any child view can read it without it being passed explicitly.",
  },
  {
    id: "dev_swift_9",
    category: "swift",
    difficulty: "hard",
    question:
      "In SwiftData (iOS 17+), how do you declare a persistent model class?",
    code: "@Model\nclass Book {\n  var title: String\n  var author: String\n  init(title: String, author: String) {\n    self.title = title\n    self.author = author\n  }\n}",
    options: [
      "Annotate the class with @NSManagedObject and register it in a .xcdatamodeld file",
      "Annotate the class with @Model; SwiftData generates the schema automatically via macros",
      "Subclass NSManagedObject and implement encode/decode manually",
      "Annotate the class with @Entity and add it to a ModelConfiguration plist",
    ],
    correctAnswer: 1,
    explanation:
      "SwiftData uses the @Model macro to transform a plain Swift class into a persistent model, automatically inferring the schema from stored properties — no .xcdatamodeld file or NSManagedObject subclass required.",
  },
  {
    id: "dev_swift_10",
    category: "swift",
    difficulty: "medium",
    question:
      "In Combine, what is the relationship between a Publisher and a Subscriber?",
    options: [
      "A Publisher pulls values from a Subscriber on demand",
      "A Publisher emits a sequence of values or a completion event; a Subscriber receives and reacts to those emissions",
      "Publishers and Subscribers are identical types aliased for readability",
      "A Subscriber creates Publishers dynamically at runtime",
    ],
    correctAnswer: 1,
    explanation:
      "In Combine, a Publisher declares how values and errors are produced over time. A Subscriber attaches to a Publisher via subscribe(_:) and receives elements through demand-based back-pressure, terminating with a completion or failure event.",
  },
  {
    id: "dev_swift_11",
    category: "swift",
    difficulty: "easy",
    question:
      "What does the 'await' keyword indicate when used inside an 'async' function in Swift?",
    code: "let image = await fetchImage(url: url)",
    options: [
      "It blocks the main thread until the function returns a value",
      "It marks a potential suspension point where the runtime may pause the current task and resume it later without blocking the thread",
      "It schedules the function call on a DispatchQueue.global()",
      "It wraps the call in a try-catch block automatically",
    ],
    correctAnswer: 1,
    explanation:
      "await marks a suspension point in Swift Concurrency. The runtime can suspend the current task (freeing the thread for other work) and resume it—potentially on a different thread—once the awaited operation completes.",
  },
  {
    id: "dev_swift_12",
    category: "swift",
    difficulty: "hard",
    question:
      "What is the purpose of 'TaskGroup' in Swift Concurrency, and when should you prefer it over sequential 'await' calls?",
    code: "await withTaskGroup(of: UIImage.self) { group in\n  for url in urls {\n    group.addTask { await fetchImage(url: url) }\n  }\n}",
    options: [
      "TaskGroup allows structured parallel execution of child tasks, collecting their results concurrently rather than waiting for each one sequentially",
      "TaskGroup replaces DispatchGroup but can only run tasks on the main actor",
      "TaskGroup is used to group UI animations for a single commit to the render tree",
      "TaskGroup serialises access to shared mutable state inside an actor",
    ],
    correctAnswer: 0,
    explanation:
      "TaskGroup lets you fan out work across multiple concurrent child tasks under structured concurrency. All child tasks are automatically awaited before the group exits, and cancellation propagates to every child automatically.",
  },
  {
    id: "dev_swift_13",
    category: "swift",
    difficulty: "medium",
    question:
      "What does the @Observable macro introduced in iOS 17 replace, and what is its main advantage?",
    options: [
      "It replaces Combine's PassthroughSubject and requires no Cancellable storage",
      "It replaces ObservableObject/Published, tracking only the specific properties actually read by each view — not the whole object — reducing unnecessary re-renders",
      "It replaces @State for all types including value types",
      "It replaces @EnvironmentObject and prohibits passing data down the view tree",
    ],
    correctAnswer: 1,
    explanation:
      "The @Observable macro (Observation framework) gives fine-grained dependency tracking: a SwiftUI view only re-renders when a property it actually accessed changes, unlike ObservableObject which triggers on any @Published change.",
  },
  {
    id: "dev_swift_14",
    category: "swift",
    difficulty: "hard",
    question:
      "What is a @resultBuilder (formerly functionBuilder) in Swift, and how does @ViewBuilder use it?",
    options: [
      "@resultBuilder is a compiler attribute that transforms a closure's statements into a single value; @ViewBuilder uses it to combine multiple child views into a single TupleView",
      "@resultBuilder is a runtime annotation that enables GPU-accelerated rendering for custom views",
      "@ViewBuilder is a property wrapper that stores view instances in a dictionary for lazy loading",
      "@resultBuilder requires all statements to return the same concrete type",
    ],
    correctAnswer: 0,
    explanation:
      "@resultBuilder defines custom DSL syntax by synthesising build methods that combine statements. @ViewBuilder is a @resultBuilder that merges up to 10 child views into TupleView, enabling the natural multi-child body syntax in SwiftUI.",
  },
  {
    id: "dev_swift_15",
    category: "swift",
    difficulty: "easy",
    question:
      "When migrating a UIKit app to SwiftUI, which wrapper type lets you embed a UIViewController inside a SwiftUI view hierarchy?",
    options: [
      "UIViewRepresentable",
      "UIHostingController only works in the other direction",
      "UIViewControllerRepresentable",
      "ViewModifier",
    ],
    correctAnswer: 2,
    explanation:
      "UIViewControllerRepresentable bridges a UIViewController into SwiftUI by implementing makeUIViewController and updateUIViewController. UIViewRepresentable does the same for UIView without a controller.",
  },
  {
    id: "dev_swift_16",
    category: "swift",
    difficulty: "medium",
    question:
      "What is the preferred Swift error-handling pattern when you need to return either a success value or an error from an asynchronous function without using throws?",
    code: "func fetchUser() -> Result<User, NetworkError> { }",
    options: [
      "Return a Bool and pass an inout NSError parameter",
      "Use Result<Success, Failure> which is an enum with .success and .failure cases, allowing callers to pattern-match the outcome",
      "Throw an NSException and catch it with @objc try blocks",
      "Use Optional<User> and encode the error in a global singleton",
    ],
    correctAnswer: 1,
    explanation:
      "Result<Success, Failure> is a typed enum for explicit error propagation without throwing. It is especially useful for callback-based APIs or when you want to pass success/failure as a value across boundaries.",
  },
  {
    id: "dev_swift_17",
    category: "swift",
    difficulty: "medium",
    question:
      "What is a core principle of Protocol-Oriented Programming (POP) in Swift, and how does it differ from class inheritance?",
    options: [
      "POP mandates that every type must inherit from a single base class called Protocol",
      "POP favors composing behaviour through protocol conformances and default implementations (protocol extensions) over deep inheritance hierarchies, and it works with value types",
      "POP is only applicable to reference types and replaces generics",
      "POP eliminates the need for any concrete types in a Swift program",
    ],
    correctAnswer: 1,
    explanation:
      "Swift's POP encourages defining capabilities as protocols with default implementations via protocol extensions. Because structs and enums can conform to multiple protocols, you gain flexible composition without fragile inheritance chains.",
  },
  {
    id: "dev_swift_18",
    category: "swift",
    difficulty: "easy",
    question:
      "In Swift, what is the primary distinction between value types (struct/enum) and reference types (class)?",
    options: [
      "Value types are always heap-allocated; reference types are always stack-allocated",
      "Assigning or passing a value type copies it; assigning or passing a reference type copies the reference — both point to the same underlying instance",
      "Only reference types can conform to protocols",
      "Value types support inheritance; reference types do not",
    ],
    correctAnswer: 1,
    explanation:
      "Value semantics mean each assignment creates an independent copy, so mutations in one place do not affect others. Reference semantics share a single instance, requiring thread-safety care but enabling shared mutable state intentionally.",
  },
  {
    id: "dev_swift_19",
    category: "swift",
    difficulty: "easy",
    question:
      "What is Swift Package Manager (SPM) and what file defines its package manifest?",
    options: [
      "SPM is Apple's dependency manager integrated into Xcode; the manifest is Package.swift",
      "SPM is a third-party tool; the manifest is Podfile",
      "SPM manages only system frameworks listed in the .xcframework bundle",
      "SPM is specific to server-side Swift and not supported for iOS targets",
    ],
    correctAnswer: 0,
    explanation:
      "Swift Package Manager is Apple's first-party dependency and build tool. Package.swift (using the PackageDescription API) declares the package name, targets, products, and external dependencies resolved from source-control URLs.",
  },
  {
    id: "dev_swift_20",
    category: "swift",
    difficulty: "medium",
    question:
      "In XCTest, what is the difference between XCTestCase unit tests and XCUITest UI tests?",
    options: [
      "XCTestCase runs in the app process and tests logic directly; XCUITest runs in a separate process and drives the app via the Accessibility API",
      "XCUITest can only run on physical devices, while XCTestCase runs only in simulators",
      "They are identical; the naming is a historical artefact",
      "XCTestCase tests require a running simulator; XCUITest tests run purely in memory",
    ],
    correctAnswer: 0,
    explanation:
      "Unit tests (XCTestCase) execute inside the app's process and can call functions directly. UI tests (XCUITest) launch the app as a black box and interact with it through the Accessibility tree via XCUIApplication, testing real user flows.",
  },
  {
    id: "dev_swift_21",
    category: "swift",
    difficulty: "medium",
    question:
      "In a modern SwiftUI app targeting iOS 14+, which lifecycle entry point replaces AppDelegate and SceneDelegate?",
    code: "@main\nstruct MyApp: App {\n  var body: some Scene {\n    WindowGroup {\n      ContentView()\n    }\n  }\n}",
    options: [
      "A class conforming to UIApplicationDelegate remains mandatory",
      "A struct conforming to the App protocol annotated with @main, which manages scenes through a body property",
      "A free function named main() in the top-level Swift file",
      "A UISceneDelegate with a storyboard entry point in Info.plist",
    ],
    correctAnswer: 1,
    explanation:
      "The App protocol provides a declarative lifecycle. @main designates the entry point, and the body returns a Scene (e.g., WindowGroup). UIApplicationDelegate/UISceneDelegate can still be bridged in via @UIApplicationDelegateAdaptor when needed.",
  },
  {
    id: "dev_swift_22",
    category: "swift",
    difficulty: "medium",
    question:
      "When should you store sensitive data such as authentication tokens in iOS Keychain instead of UserDefaults?",
    options: [
      "Never — UserDefaults is encrypted by default on all iOS versions",
      "Only when the data size exceeds 4 KB, because UserDefaults has a size limit",
      "Always for sensitive secrets — Keychain data is encrypted, access-controlled by the Secure Enclave/Secure Element, and survives app reinstalls; UserDefaults is an unencrypted plist",
      "Keychain is deprecated in iOS 16+; use CloudKit private database instead",
    ],
    correctAnswer: 2,
    explanation:
      "UserDefaults stores data as a plain plist file readable by anyone with device access. Keychain items are encrypted by iOS at rest, protected by Data Protection classes, and can be scoped to an app or sharing group, making it the correct place for tokens and passwords.",
  },
  {
    id: "dev_swift_23",
    category: "swift",
    difficulty: "hard",
    question:
      "What is an 'unowned' reference in Swift, and when is it safe to use instead of 'weak'?",
    options: [
      "unowned is identical to weak but uses less memory",
      "unowned is a non-optional reference that does not retain the object; it is safe only when the referenced object is guaranteed to outlive the reference — accessing it after deallocation causes a crash",
      "unowned prevents ARC from tracking the object at all, acting like an unsafe pointer",
      "unowned can only be used inside actors to avoid await overhead",
    ],
    correctAnswer: 1,
    explanation:
      "Unlike weak (which becomes nil on deallocation), unowned remains a non-nil reference after the target is deallocated, triggering a crash on access. Use it only when you can guarantee the referenced object's lifetime exceeds the reference — e.g., a child referencing its parent.",
  },
  {
    id: "dev_swift_24",
    category: "swift",
    difficulty: "hard",
    question:
      "In Combine, what does the 'sink' operator return and why must you retain it?",
    code: "var cancellables = Set<AnyCancellable>()\n\npublisher\n  .sink { value in print(value) }\n  .store(in: &cancellables)",
    options: [
      "sink returns Void; the subscription is managed automatically by the system",
      "sink returns an AnyCancellable token; if it is not retained (stored), the subscription is immediately cancelled and you receive no values",
      "sink returns a Publisher that must be assigned to @Published",
      "sink returns a Task handle used to cancel the subscription on a background thread",
    ],
    correctAnswer: 1,
    explanation:
      "sink attaches a subscriber and returns an AnyCancellable. When this token is deallocated, the subscription cancels. Storing it in a Set<AnyCancellable> (or similar) keeps the subscription alive for the owner's lifetime.",
  },
  {
    id: "dev_swift_25",
    category: "swift",
    difficulty: "hard",
    question:
      "What advantage does SwiftData have over Core Data when querying persistent objects in SwiftUI?",
    options: [
      "SwiftData stores data in iCloud by default without any configuration",
      "SwiftData provides the @Query property wrapper which automatically fetches, sorts, and filters results directly in a SwiftUI view, re-rendering on any underlying data change without manual NSFetchedResultsController setup",
      "SwiftData replaces SQLite with a custom binary format for 10× faster reads",
      "SwiftData requires no model classes; queries return untyped dictionaries",
    ],
    correctAnswer: 1,
    explanation:
      "@Query (SwiftData) is a property wrapper that integrates the fetch lifecycle directly with SwiftUI's state system. It eliminates the boilerplate of NSFetchedResultsController and NSManagedObjectContext observation required by Core Data.",
  },
];
