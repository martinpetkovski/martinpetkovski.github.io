# Unreal Engine C++ Code Standard for AI Agents

Every rule below is mandatory for AI agents, and each comes with an example that follows it. Follow Epic's [Unreal Engine coding standard](https://dev.epicgames.com/documentation/en-us/unreal-engine/epic-cplusplus-coding-standard-for-unreal-engine); the rules below add to it, and where the two differ, the rules below win.

## 1. Scope and process

### 1.1 New code follows this standard

Every line you add follows this standard, even when the code around it doesn't.

```diff
 void FVehicle::Reset()
 {
 	if(bActive) Speed=0;
+	if (bResetFuel)
+	{
+		Fuel = 0.0f;
+	}
 }
```

### 1.2 Lines you change follow this standard

A line you change is rewritten so that it follows this standard. Names and types declared on other lines stay as they are, unless the task explicitly asks to change them (rule 1.3).

```diff
 void FVehicle::Reset()
 {
-	if(bActive) Speed=0;
+	if (bActive)
+	{
+		Speed = gIdleSpeed;
+	}
 }
```

### 1.3 Lines the task doesn't need stay unchanged

Don't reformat, restyle or rename lines the task doesn't need, unless the task explicitly asks for it. The only exceptions are the copyright line and the third-party code markers, which you add to every file you create or change (rules 10.2 and 10.3). Example task: "Set the maximum speed to 200."

```diff
-constexpr float gMaxSpeed = 150.0f;
+constexpr float gMaxSpeed = 200.0f;
 void FVehicle::Stop(){Speed=0;}
```

### 1.4 Renaming

You may rename the local variables and arguments of a function you are changing. Renaming anything else (member variables, functions, types, enum members, macros, global variables, files) is allowed only when the task explicitly asks for it.

```diff
 float FVehicle::GetRange() const
 {
-	float fuel_left = Fuel - Reserve;
-	return fuel_left * Efficiency;
+	const float FuelLeft = Fuel - Reserve;
+	return FuelLeft * Efficiency * gRangeFactor;
 }
```

### 1.5 Only write what is used

Add only code that is used now. Something is used when code or a Blueprint in the project calls, reads or binds to it, or when the task explicitly asks for it. Functions, member variables, arguments, classes, files, enum members, settings, virtual functions, delegates and placeholder implementations that nothing uses yet are not allowed. If you can't see Blueprints: treat anything with a Blueprint or editor specifier (`BlueprintCallable`, `BlueprintPure`, `BlueprintReadOnly`, `BlueprintReadWrite`, `BlueprintAssignable`, `BlueprintImplementableEvent`, `BlueprintNativeEvent`, `EditAnywhere`, `EditDefaultsOnly`, `EditInstanceOnly`, `VisibleAnywhere`, `VisibleDefaultsOnly`) as used, and add these specifiers only when the task asks for Blueprint or editor access. Example task: "Add a function that returns the vehicle's range, and show it in the HUD."

```diff
+float GetRange() const;
```

### 1.6 Ask before adding a dependency

A dependency is a library, engine module, plugin or package the project doesn't use yet. Ask before you include its headers, add it to a build file (`*.Build.cs`, `*.Target.cs`, `*.uproject`, `*.uplugin`, `CMakeLists.txt`, `vcpkg.json`, `conanfile.txt`) or copy its source code into the project. Don't ask when the task explicitly asks for that dependency.

```text
This change needs the Json module, which the project doesn't use yet.
May I add "Json" to PublicDependencyModuleNames in VehicleGame.Build.cs?
```

### 1.7 Ask before adding a global variable

A global variable is a mutable variable declared outside any function or class, including `extern` declarations. Global constants (`constexpr` or `const`) are allowed without asking. Don't ask when the task explicitly asks for that variable.

```cpp
constexpr float gMaxSpeed = 200.0f;
```

### 1.8 Ask before creating a new file

Ask before you create any new file: a header, a source file or any other file. Don't ask when the task explicitly asks for that file.

```text
This change needs a new class, FFuelTank.
May I create FuelTank.h and FuelTank.cpp for it?
```

### 1.9 Compiler warnings

Your change compiles without new warnings. Fix the cause of every warning. Suppressing a warning (`#pragma warning(disable: ...)`, `#pragma clang diagnostic ignored`, `PRAGMA_DISABLE_DEPRECATION_WARNINGS`, compiler flags) is not allowed without explicit permission.

```diff
-	const int32 RoundedSpeed = Speed;
+	const int32 RoundedSpeed = FMath::RoundToInt32(Speed);
```

### 1.10 Code that Unreal Engine defines

Names, signatures and syntax that Unreal Engine defines keep the engine's form, even when another rule says otherwise:

1. An override of an engine function keeps the engine's function name, return type and argument types; the naming rules don't apply to it. Rule 5.1 still applies.
2. Arguments of engine macros keep the form the engine requires, including plain string literals in specifiers (rule 6.2).
3. Functions the engine requires outside classes follow rule 7.6.

```cpp
virtual bool Initialize() override;
virtual void Tick(const float DeltaSeconds) override;

UPROPERTY(EditAnywhere, Category = "Vehicle")
float MaxSpeed = 0.0f;
```

## 2. Naming

### 2.1 Event handlers

A function that reacts to an event (bound to a delegate, a timer or an input) is named `On` followed by what happened.

```cpp
void OnFuelEmpty();
void OnRefuelFinished();
```

### 2.2 Functions that return bool

A function that answers a question starts with `Is`, `Has`, `Can` or `Should`. A function that performs an action and returns whether it succeeded starts with `Try`.

```cpp
bool IsWalking() const;
bool HasFuel() const;
bool CanJump() const;
bool ShouldRespawn() const;
bool TryLoad(const FString& Path);
```

### 2.3 Loop counters

Counting loops use `i`, `j` and `k` for the first, second and third nesting level. Range-based `for` loop variables use PascalCase.

```cpp
for (int32 i = 0; i < RowCount; i++)
{
	for (int32 j = 0; j < ColumnCount; j++)
	{
		Grid[i * ColumnCount + j] = 0;
	}
}

for (FWheel& Wheel : Wheels)
{
	Wheel.Reset();
}
```

### 2.4 Global variables and constants

Global variables and global constants start with `g`, followed by PascalCase. Global boolean constants start with `gb`.

```cpp
constexpr float gMaxSpeed = 200.0f;
constexpr int32 gMaxWheelCount = 8;
constexpr bool gbUseVSync = true;
```

### 2.5 Arguments with the same name as a member

An argument that would have the same name as a member variable starts with `In`.

```cpp
void FVehicle::SetSpeed(const float InSpeed)
{
	Speed = InSpeed;
}
```

### 2.6 Template parameters

Type template parameters use a descriptive name that ends in `Type`; single-letter names are not allowed.

```cpp
template <typename ObjectType>
class TAttribute;

template <typename InElementType>
class TContainer final
{
public:
	using ElementType = InElementType;
};
```

### 2.7 Macros

Macro names start with the project's name in uppercase and an underscore, followed by uppercase words separated by underscores. Example with the project `VehicleGame`:

```cpp
#define VEHICLEGAME_ENABLE_DEBUG 1
```

### 2.8 Labels

Labels use uppercase words separated by underscores.

```cpp
SEARCH_DONE:
```

### 2.9 File names

A file name never matches the name of an Unreal Engine header (for example `Engine.h`, `Actor.h`, `World.h`, `Pawn.h`); give the type a different name instead.

```text
VehicleEngine.h     contains FVehicleEngine
```

## 3. Formatting

### 3.1 clang-format

Formatting follows the [`.clang-format`](https://www.najjak.com/n/pages/.clang-format) file in the project root, next to this document. It sets tabs 4 columns wide, a limit of 120 columns, braces on their own lines and always used, access specifiers at the class braces, `*` and `&` attached to the type, spaces around operators and after control keywords, one statement per line, one enum member per line and a line break at the end of every file. Format only the lines you add or change (rule 1.3); never format whole files. If clang-format isn't available, format the changed lines by hand to match the file and say so when you report the change.

### 3.2 One variable per declaration

```cpp
float Speed = 0.0f;
float Fuel = 0.0f;
FVehicle* FirstVehicle = nullptr;
FVehicle* SecondVehicle = nullptr;
```

### 3.3 One assignment per statement

```cpp
Speed = 0.0f;
Fuel = 0.0f;
```

### 3.4 Long lines

When an expression doesn't fit in 120 columns, move parts of it into named local variables instead of letting clang-format wrap it. Split a long string literal into adjacent `TEXT()` literals.

```cpp
const float DragForce = gDragFactor * AirDensity * Speed * Speed;
const float RollingForce = RollingCoefficient * Mass * gGravity;
const float TotalForce = DragForce + RollingForce + EngineBrakeForce;

const FString Message = TEXT("The vehicle could not be spawned because its spawn point is blocked. ")
	TEXT("Move the spawn point or remove the blocking actor.");
```

## 4. Functions and variables

### 4.1 Indentation depth

Code inside a function is at most 5 levels deep. Statements directly in the function body are level 1. Move deeper code into a helper function.

```cpp
void FGarage::Service()
{
	for (FWheel& Wheel : Wheels)
	{
		if (CanReplaceWheel(Wheel))
		{
			ReplaceWheel(Wheel);
		}
	}
}

bool FGarage::CanReplaceWheel(const FWheel& Wheel) const
{
	return Wheel.IsWorn() && HasSpareWheel() && bMechanicAvailable && Wheel.CanBeRemoved() && bCustomerApproved;
}
```

### 4.2 Number of local variables

A function declares at most 10 local variables. Loop counters (`i`, `j`, `k`) and function arguments don't count.

```text
void FVehicle::Update(const float DeltaTime)    10 local variables, plus i and j
```

### 4.3 Returning from a function

A function has one `return` at its end. Early returns are allowed only at the very start of the body, before any other statement; each one is an `if` whose body contains only the `return`.

```cpp
int32 FGarage::CountWheels(const FVehicle* const Vehicle) const
{
	if (!Vehicle)
	{
		return 0;
	}

	int32 WheelCount = 0;

	if (Vehicle->HasWheels())
	{
		WheelCount = Vehicle->GetWheelCount();
	}

	return WheelCount;
}
```

### 4.4 Leaving a loop

`continue` and `break` are allowed only at the very start of a loop body, before any other statement; each one is an `if` whose body contains only the `continue` or `break`.

```cpp
for (FVehicle* const Vehicle : Vehicles)
{
	if (!Vehicle)
	{
		continue;
	}

	Vehicle->Update(DeltaTime);
}
```

### 4.5 Helper functions

When a function would break rule 4.1 or 4.2, move part of it into a helper function whose name says what the part does.

```cpp
bool CanReplaceWheel(const FWheel& Wheel) const;
void RefillFuelTank();
```

### 4.6 inline

`inline` is allowed only on functions with at most 3 lines between the braces. `FORCEINLINE` is not allowed.

```cpp
inline float FVehicle::GetSquaredSpeed() const
{
	return Speed * Speed;
}
```

### 4.7 Named constants instead of literals

Arguments of function and constructor calls are variables or named constants, not literals. The allowed literals are `0`, `1`, `0.0f`, `1.0f`, `nullptr` and string literals inside `TEXT()`.

```cpp
constexpr int32 gSoldierSpawnCount = 5;

const bool bSpawnImmediately = true;
SpawnUnits(TEXT("Soldier"), gSoldierSpawnCount, bSpawnImmediately);
```

### 4.8 References and pointers as arguments

An argument for which every caller passes a valid object is a reference. An argument for which a caller can pass null is a pointer. Exception: types that inherit from `UObject` are always passed by pointer.

```cpp
void Repair(FVehicle& Vehicle);
void Follow(const FVehicle* const Target);
void Attach(UVehicleComponent* const Component);
```

### 4.9 Null checks

A function checks every pointer for null before it first dereferences it. A pointer argument is checked with an early return at the start of the function (rule 4.3). A pointer obtained later in the function is checked with `if (Pointer)`, and the code that uses it goes inside that block.

```cpp
void FDrone::Follow(const FVehicle* const Target)
{
	if (!Target)
	{
		return;
	}

	MoveTo(Target->GetLocation());
}

void FGarage::RepairNearestVehicle()
{
	const FVector Location = GetLocation();
	FVehicle* const Vehicle = FindNearestVehicle(Location);

	if (Vehicle)
	{
		Vehicle->Repair();
	}
}
```

### 4.10 Reuse existing functions

Before you write new logic, look for a function in the project or in Unreal Engine (`FMath`, `Algo`, `FString`, `TArray` and others) that already does it, and call that function instead of writing the logic again. Reuse a function only when it does exactly what the task needs; don't change an existing function's behavior to fit a new caller. When code you add would repeat the same logic in more than one place, put it in one helper function (rule 4.5) and call it from each place.

```diff
-	const float ClampedSpeed = Speed < 0.0f ? 0.0f : (Speed > gMaxSpeed ? gMaxSpeed : Speed);
+	const float ClampedSpeed = FMath::Clamp(Speed, 0.0f, gMaxSpeed);
```

## 5. const correctness

### 5.1 Arguments passed by value

An argument passed by value (including a pointer itself) that the function doesn't change is `const`, in both the declaration and the definition.

```cpp
void SetSpeed(const float InSpeed);
void Follow(const FVehicle* const Target);

void FVehicle::SetSpeed(const float InSpeed)
{
	Speed = InSpeed;
}
```

### 5.2 Local variables

A local variable that doesn't change after initialization is `const`. This includes range-based `for` loop variables.

```cpp
const float Distance = Speed * Time;

float TotalPressure = 0.0f;

for (const FWheel& Wheel : Wheels)
{
	TotalPressure += Wheel.GetPressure();
}
```

### 5.3 const pointers

A pointer that is never reassigned has `const` after the `*`. A pointer whose target isn't modified has `const` before the type.

```cpp
const FVehicle* const Leader = FindLeader();
FVehicle* const Target = FindTarget();
Target->Stop();
```

### 5.4 Return values

A function returns a member by value, by `const` reference or by pointer to `const`. Returning a non-`const` reference or pointer to a member is not allowed.

```cpp
float GetSpeed() const;
const FMotor& GetMotor() const;
const FDriver* GetDriver() const;
```

### 5.5 const member variables

A member variable that is set only during construction is `const`. Exceptions: members of types that are copied, assigned or stored in containers, and members marked `UPROPERTY`.

```cpp
class FVehicle
{
public:
	explicit FVehicle(const int32 InWheelCount);

private:
	const int32 WheelCount;
};

FVehicle::FVehicle(const int32 InWheelCount)
	: WheelCount(InWheelCount)
{
}
```

```cpp
class FWheelSlot final
{
public:
	explicit FWheelSlot(const int32 InIndex);
	int32 GetIndex() const { return Index; }

private:
	int32 Index = 0;
};

TArray<FWheelSlot> Slots;
```

## 6. Types

### 6.1 Sized types

Integers use `int8`, `int16`, `int32`, `int64`, `uint8`, `uint16`, `uint32` or `uint64`; sizes use `SIZE_T`. Characters use `TCHAR`. Booleans use `bool`. `int`, `unsigned`, `short`, `long`, `long long`, `char`, `size_t` and `BOOL` are not allowed. `ANSICHAR` and `UTF8CHAR` are allowed only for arguments of functions whose parameters use them.

```cpp
int32 WheelCount = 4;
uint8 Flags = 0;
int64 Timestamp = 0;
bool bReady = false;
const SIZE_T Size = sizeof(FVehicle);
```

### 6.2 Strings without TEXT()

`TEXT()` is not used for strings inside the specifiers of `UCLASS`, `USTRUCT`, `UENUM`, `UMETA`, `UPROPERTY`, `UFUNCTION` and `UPARAM`, for `#include` paths, for `static_assert` messages, or for arguments of functions whose parameters are `const ANSICHAR*` (plain literal) or `const UTF8CHAR*` (`UTF8TEXT()`).

```cpp
UPROPERTY(EditAnywhere, Category = "Vehicle")
float MaxSpeed = 0.0f;
```

### 6.3 Enums

Every enum declares its underlying type: `uint8`, or a larger sized type when the enum has more than 256 values. New unscoped enums are not allowed.

```cpp
UENUM(BlueprintType)
enum class EElement : uint8
{
	Air,
	Water,
	Earth,
	Fire
};
```

### 6.4 Members of existing unscoped enums

Members you add to an existing unscoped enum start with `k`.

```diff
 enum ELegacyElement
 {
 	kAir,
-	kWater
+	kWater,
+	kFire
 };
```

### 6.5 Casts

| Cast | Rule |
|---|---|
| `static_cast` | Allowed for upcasts, numeric conversions and conversions between enums and integers. |
| `static_cast` downcast | Allowed for types that don't inherit from `UObject`, only inside an `if` that checks the object's type through its base class. |
| `StaticCastSharedRef`, `StaticCastSharedPtr` | Allowed for `TSharedRef` and `TSharedPtr` downcasts, only inside an `if` that checks the object's type. |
| `Cast<T>()`, `CastChecked<T>()` | Allowed for casts of types that inherit from `UObject`. |
| `dynamic_cast` | Not allowed (Unreal Engine builds without RTTI). |
| C-style cast `(float)Value` | Not allowed. |
| Functional cast `float(Value)` | Not allowed. |
| `const_cast` | Not allowed. |
| `reinterpret_cast` | Not allowed. |

```cpp
const float Ratio = static_cast<float>(Count) / static_cast<float>(Total);
AVehiclePawn* const Pawn = Cast<AVehiclePawn>(Actor);

if (Shape.GetType() == EShapeType::Circle)
{
	const FCircle& Circle = static_cast<const FCircle&>(Shape);
	DrawCircle(Circle);
}
```

## 7. Language features

### 7.1 auto

`auto` is not allowed anywhere, including iterators, structured bindings and trailing return types. Write the type.

```cpp
const FVehicle* const Vehicle = VehiclesById.Find(Id);
const float Speed = Vehicle->GetSpeed();
float GetSpeed() const;
```

### 7.2 Lambda expressions

Lambda expressions are not allowed. Call named functions instead. When an operation needs a value (filtering, finding, removing), write a member function that loops over the container. A comparison that needs no value is passed as a function object: a struct with no member variables and one `operator()`.

```cpp
TArray<FVehicle*> FGarage::GetVehiclesSlowerThan(const float MaxSpeed) const
{
	TArray<FVehicle*> SlowVehicles;

	for (FVehicle* const Vehicle : Vehicles)
	{
		if (Vehicle && Vehicle->GetSpeed() < MaxSpeed)
		{
			SlowVehicles.Add(Vehicle);
		}
	}

	return SlowVehicles;
}
```

```cpp
struct FIsFaster final
{
public:
	bool operator()(const FVehicle& First, const FVehicle& Second) const;
};

bool FIsFaster::operator()(const FVehicle& First, const FVehicle& Second) const
{
	return First.GetSpeed() > Second.GetSpeed();
}

Algo::Sort(Vehicles, FIsFaster());
```

### 7.3 Exceptions

`throw`, `try` and `catch` are not allowed. Report failure through the return value (rule 2.2) and log it with `UE_LOG`.

```cpp
bool FConfig::TryLoad(const FString& FilePath)
{
	if (FilePath.IsEmpty())
	{
		return false;
	}

	const bool bLoaded = TryReadFile(FilePath);

	if (!bLoaded)
	{
		UE_LOG(LogVehicle, Error, TEXT("Could not load the config file %s."), *FilePath);
	}

	return bLoaded;
}
```

### 7.4 Macros

Defining a macro is allowed only in two cases: macros used only in `#if` / `#ifdef` checks, and macros that need the `#` or `##` operator. Constants use `constexpr`; function-like code uses functions. Using engine macros (`UCLASS`, `UPROPERTY`, `UE_LOG`, `check`, `DECLARE_DELEGATE` and others) is allowed.

```cpp
#define VEHICLEGAME_ENABLE_DEBUG 1

#if VEHICLEGAME_ENABLE_DEBUG
DrawDebugInfo();
#endif

#define VEHICLEGAME_STRINGIFY(Name) #Name
```

### 7.5 Namespaces

Don't declare namespaces. `using namespace` and `using` declarations of single names are not allowed. Names from existing namespaces are written in full.

```cpp
class FVehiclePhysics final
{
public:
	float GetDrag(const float Speed) const;
};

Algo::Sort(Vehicles, FIsFaster());
```

### 7.6 Free functions

Every function is a member of a class or struct. Functions outside a class are not allowed. Exception: functions that Unreal Engine requires outside classes (`GetTypeHash` overloads, operators that can't be members) are declared as `friend` inside the type they belong to, and defined in its source file.

```cpp
class FVehicle
{
public:
	float GetBrakingDistance(const float Friction) const;
};
```

```cpp
struct FVehicleId final
{
public:
	friend uint32 GetTypeHash(const FVehicleId& Id);
	friend bool operator==(const FVehicleId& First, const FVehicleId& Second);

	int32 Value = 0;
};
```

### 7.7 Type aliases

Type aliases use `using`. `typedef` is not allowed.

```cpp
using FWheelList = TArray<FWheel>;
```

### 7.8 goto

`goto` is allowed only to leave nested loops: it jumps forward to a label placed directly after the outermost loop. Any other `goto` is not allowed.

```cpp
for (int32 i = 0; i < RowCount; i++)
{
	for (int32 j = 0; j < ColumnCount; j++)
	{
		if (Grid[i * ColumnCount + j] == Target)
		{
			goto SEARCH_DONE;
		}
	}
}

SEARCH_DONE:
ReportResult();
```

### 7.9 switch

`switch` is not allowed. Use an `if` / `else if` chain. A final `else` is written only when it has statements.

```cpp
if (Mode == EMode::Fast)
{
	const float Boost = GetBoost();
	Accelerate(Boost);
}
else if (Mode == EMode::Slow || Mode == EMode::Parked)
{
	Brake();
}
```

## 8. Classes and structs

### 8.1 Order inside a class

Access sections appear in the order `public`, `protected`, `private`, each at most once. Inside each access section, members appear in this order: `friend` declarations, nested types (classes, structs, enums), type aliases, constants, member variables, functions.

```cpp
class FVehicle
{
public:
	friend class FGarage;

	enum class EState : uint8
	{
		Parked,
		Driving
	};

	using FWheelList = TArray<FWheel>;

	float GetSpeed() const;

private:
	const int32 WheelCount = 4;
	float Speed = 0.0f;

	void UpdateWheels();
};
```

### 8.2 struct or class

Use a `struct` when every member variable can change independently of the others; it has one `public` section with member variables only. Function objects (rule 7.2) are structs with only an `operator()`. Structs may also declare the `friend` functions of rule 7.6. Use a `class` when changing one member requires updating another; its member variables are private and change through functions.

```cpp
struct FVehicleParameters final
{
public:
	int32 WheelCount = 4;
	float Horsepower = 0.0f;
};

class FVehicle
{
public:
	void SetHorsepower(const float InHorsepower);

private:
	float Horsepower = 0.0f;
	float FuelConsumption = 0.0f;
};

void FVehicle::SetHorsepower(const float InHorsepower)
{
	Horsepower = InHorsepower;
	FuelConsumption = Horsepower * gFuelPerHorsepower;
}
```

### 8.3 Access to member variables

Member variables of a class are private and are read and changed through `Get` and `Set` functions (`Is`, `Has`, `Can` or `Should` for booleans, rule 2.2). Member variables of a struct are used directly. Exception: delegate and event members of a class are public, so that other objects can bind to them. Add only the getters and setters that are used (rule 1.5). A private `UPROPERTY` that Blueprint reads or writes has `meta = (AllowPrivateAccess = "true")`.

```cpp
class FVehicle
{
public:
	float GetSpeed() const { return Speed; }
	void SetSpeed(const float InSpeed) { Speed = InSpeed; }
	bool IsRunning() const { return bIsRunning; }

private:
	float Speed = 0.0f;
	bool bIsRunning = false;
};
```

```cpp
UCLASS()
class AVehiclePawn : public APawn
{
	GENERATED_BODY()

private:
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Vehicle", meta = (AllowPrivateAccess = "true"))
	float MaxSpeed = 0.0f;
};
```

### 8.4 virtual functions

A function is `virtual` only when a subclass overrides it or it is pure virtual. A class with virtual functions has a virtual destructor.

```cpp
class FVehicle
{
public:
	virtual ~FVehicle();
	virtual float GetMaxSpeed() const;
};

class FTruck final : public FVehicle
{
public:
	virtual float GetMaxSpeed() const override;
};
```

### 8.5 final

A class or struct without `UCLASS` or `USTRUCT` is `final` unless another class or struct in the project inherits from it. Search the project for subclasses before deciding; when you add a subclass, remove `final` from its parent. Interfaces are never `final`.

```cpp
class FTruck final : public FVehicle
{
};

class FWheel final
{
};
```

## 9. Files

### 9.1 Contents of a header

A header contains declarations. Three kinds of definitions are allowed in a header: getters and setters with one statement written on one line, `inline` functions (rule 4.6) and template definitions. `inline` functions and template definitions go below all other declarations.

```cpp
// Copyright Example Studio. All Rights Reserved.

#pragma once

#include "CoreMinimal.h"

class FVehicle
{
public:
	float GetSpeed() const { return Speed; }
	void SetSpeed(const float InSpeed) { Speed = InSpeed; }
	float GetSquaredSpeed() const;
	void Update(const float DeltaTime);

	template <typename ValueType>
	ValueType ScaleBySpeed(const ValueType& Value) const;

private:
	float Speed = 0.0f;
};

inline float FVehicle::GetSquaredSpeed() const
{
	return Speed * Speed;
}

template <typename ValueType>
ValueType FVehicle::ScaleBySpeed(const ValueType& Value) const
{
	return Value * Speed;
}
```

### 9.2 Include order

Includes appear in this order, with one empty line between groups and alphabetical order inside each group:

1. The header of the current source file.
2. Headers from the same project.
3. Unreal Engine headers, with quotes.
4. Third-party headers, wrapped in third-party markers (rule 10.3).

Precompiled headers are not included by hand; Unreal Build Tool manages them. In a header, the `.generated.h` include is the last include.

```cpp
// Copyright Example Studio. All Rights Reserved.

#include "Vehicle.h"

#include "Motor.h"
#include "Wheel.h"

#include "Algo/Sort.h"
#include "Kismet/GameplayStatics.h"
```

```cpp
// Copyright Example Studio. All Rights Reserved.

#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Pawn.h"

#include "VehiclePawn.generated.h"
```

## 10. Comments

### 10.1 Where comments are allowed

The only comments allowed are the copyright line at the top of the file (rule 10.2) and the third-party code markers with their `clang-format off` / `on` switches (rule 10.3). No other comments are allowed.

```cpp
// Copyright Example Studio. All Rights Reserved.

#pragma once

#include "CoreMinimal.h"

// @third party code - BEGIN TinyXML2
// clang-format off
#include "tinyxml2.h"
// clang-format on
// @third party code - END TinyXML2
```

### 10.2 Copyright line

The copyright line is the exact line that the project's existing files use, followed by one empty line; if no file has one, ask for it. Add the line to every file you create or change that doesn't have it.

```diff
+// Copyright Example Studio. All Rights Reserved.
+
 #pragma once

 #include "CoreMinimal.h"
```

### 10.3 Third-party code

Third-party code keeps its own style: no rule of this standard applies inside it. Directly inside its `@third party code` BEGIN and END markers, `// clang-format off` and `// clang-format on` switch formatting off. Add missing markers to every file you create or change.

```cpp
// @third party code - BEGIN TinyXML2
// clang-format off
#include "tinyxml2.h"
// clang-format on
// @third party code - END TinyXML2
```
