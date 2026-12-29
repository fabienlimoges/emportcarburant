# flotte Specification

## Purpose

Lets the pilot choose the aircraft of the flight among the club fleet, and provides the calculation with
its characteristics from the flight manual: hourly consumption, unusable fuel and tank capacity.

## Requirements

### Requirement: FLEET-001 Club fleet listed
The system SHALL list the aircraft of the club fleet with their registration number.

#### Scenario: Club fleet listed
- **WHEN** the application opens
- **THEN** the "Avion" field lists "F-GGXD, F-HAAC, F-HFNG, F-BUPS, F-BXEQ"

### Requirement: FLEET-002 Default aircraft
When the application opens, the system SHALL select the first aircraft of the club fleet.

#### Scenario: First aircraft selected
- **WHEN** the application opens
- **THEN** the selected aircraft is "F-GGXD"

### Requirement: FLEET-003 Aircraft characteristics displayed
When the pilot selects an aircraft, the system SHALL display its hourly consumption, its unusable fuel and
its tank capacity as read-only values.

#### Scenario: Characteristics of the selected aircraft
- **WHEN** the pilot selects the aircraft "F-HFNG"
- **THEN** the system displays a consumption of 23 L/h, 6 L of unusable fuel and a capacity of 146 L
- **AND** these characteristics cannot be edited

### Requirement: FLEET-004 Results recalculated
When the pilot selects an aircraft, the system SHALL recalculate every result with the characteristics of
that aircraft.

#### Scenario: Consumption and unusable fuel taken into account
- **GIVEN** 110 L of fuel on board
- **WHEN** the pilot selects the aircraft "F-HFNG"
- **THEN** the usable fuel is "104,0 L"
- **AND** the endurance is "4 h 31"

#### Scenario: Tank capacity taken into account
- **GIVEN** 150 L of fuel on board
- **WHEN** the pilot selects the aircraft "F-HFNG"
- **THEN** the verdict reports that 150 L exceeds the 146 L capacity
