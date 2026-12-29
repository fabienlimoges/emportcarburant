# indicateurs-pilote Specification

## Purpose

Compares the quantity actually put in the aircraft with the fuel summary: usable fuel, endurance, maximum
flight duration and a verdict telling whether the fuel on board is sufficient.

## Requirements

### Requirement: PILOT-001 Fuel on board
The system SHALL let the pilot enter the quantity actually put in the aircraft, in litres, with 110 L as the
default value.

#### Scenario: Default value
- **WHEN** the application opens
- **THEN** the fuel on board is 110 L

### Requirement: PILOT-002 Usable fuel and endurance
The system SHALL calculate the usable fuel as the fuel on board minus the unusable fuel, never below 0 L.
The system SHALL calculate the endurance as usable fuel / hourly consumption, displayed in the format
"h hmm".

#### Scenario: 110 L on board F-GGXD
- **WHEN** 110 L are on board F-GGXD (25 L/h, 10 L unusable)
- **THEN** the usable fuel displayed is "100,0 L" and the endurance "4 h 00"

### Requirement: PILOT-003 Maximum flight duration
The system SHALL calculate the maximum flight duration as (usable fuel − final reserve fuel, never below 0) /
hourly consumption, displayed in the format "h hmm".

#### Scenario: Day flight on F-GGXD
- **WHEN** 100 L are usable on F-GGXD (25 L/h) with the day reserve (30 min, 12.5 L)
- **THEN** the maximum flight duration displayed is "3 h 30"

### Requirement: PILOT-004 Capacity verdict
If the fuel on board exceeds the tank capacity, then the system SHALL give a negative verdict that reports it.
If the fuel on board does not exceed the tank capacity but the required fuel does, then the system SHALL give
a negative verdict stating that the flight is impossible as planned.
The system SHALL apply these checks before the comparison with the required fuel.

#### Scenario: Fuel on board above the capacity
- **WHEN** 120 L are entered on board F-GGXD (110 L capacity)
- **THEN** the verdict is negative and states that the quantity entered exceeds the capacity of F-GGXD

#### Scenario: Required fuel above the capacity
- **WHEN** the required fuel is 130 L on F-GGXD (110 L capacity)
- **THEN** the verdict is negative and states that the flight is impossible as planned

### Requirement: PILOT-005 Fuel verdict
While the capacity is not exceeded, if the fuel on board is greater than or equal to the unrounded sum of the
fuel summary, then the system SHALL give a positive verdict that recalls the fuel on board and the rounded
required fuel.
While the capacity is not exceeded, if the fuel on board is less than this sum, then the system SHALL give a
negative verdict that states the missing quantity, rounded up to the next litre.

#### Scenario: Sufficient fuel
- **WHEN** 110 L are on board and the sum of the fuel summary is 98.3 L
- **THEN** the verdict is positive and displays "110 L à bord ≥ 99 L requis"

#### Scenario: Insufficient fuel
- **WHEN** 90 L are on board and the sum of the fuel summary is 98.3 L
- **THEN** the verdict is negative and states that 9 L are missing
