# carburant/consommation-etape Specification

## Purpose

Calculates for each leg the total time and the fuel needed, from the distance, the ground speed, the taxi
and circuit joining allowances, the aircraft consumption and the contingency.

## Requirements

### Requirement: LEGFUEL-001 Leg time
The system SHALL calculate the time of a leg as the sum of a taxi allowance of 5 min, the flight time
(distance / ground speed × 60, in minutes) and a circuit joining allowance of 10 min.
If the ground speed is not positive, then the system SHALL use a flight time of 0 min.
The system SHALL recall these allowances in the general parameters.

#### Scenario: Leg of 100 NM at 100 kt
- **WHEN** a leg is 100 NM at 100 kt
- **THEN** its total time is 75 min (5 + 60 + 10)

### Requirement: LEGFUEL-002 Leg fuel
The system SHALL calculate the base fuel of a leg as total time / 60 × hourly consumption.
The system SHALL calculate the contingency fuel as the base fuel × the contingency percentage of the leg.
The system SHALL calculate the fuel of the leg as the sum of the two.

#### Scenario: Leg of 75 min on F-BUPS with 10% contingency
- **WHEN** a leg lasts 75 min on F-BUPS (32 L/h) with 10% contingency
- **THEN** the base fuel is 40.0 L, the contingency fuel 4.0 L and the fuel of the leg 44.0 L

### Requirement: LEGFUEL-003 Leg display
The system SHALL display for each leg its total time and its fuel, a time bar divided into taxi, flight and
circuit joining with a legend in minutes and in litres, and the line "Conso … + aléas … % (…) = …".
The system SHALL display volumes to a tenth of a litre with a decimal comma.

#### Scenario: Details displayed
- **WHEN** a leg lasts 75 min for 44.0 L on F-BUPS with 10% contingency
- **THEN** the heading of the leg displays "75 min · 44,0 L"
- **AND** the detail line displays "Conso 40,0 L + aléas 10 % (4,0 L) = 44,0 L"
