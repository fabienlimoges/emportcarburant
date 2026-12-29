# trajet/saisie-etapes Specification

## Purpose

Describes the flight input: three legs with their aerodromes, distance, ground speed and contingency, and a
diversion plan to an alternate aerodrome.

## Requirements

### Requirement: LEG-001 Leg fields
The system SHALL provide for each of the three legs the fields De, Vers, Distance (NM), Vitesse sol (kt) and
Aléas (%).
When the application opens, the system SHALL set De and Vers to "LF", the ground speed to 95, 100 and 90 kt
for legs 1, 2 and 3, and the contingency to 10%.

#### Scenario: Values at opening
- **WHEN** the application opens
- **THEN** the De and Vers fields of the three legs contain "LF"
- **AND** the ground speeds are 95, 100 and 90 kt and the contingency is 10%

### Requirement: LEG-002 Aerodrome codes in upper case
When the pilot types in an aerodrome field (De, Vers, alternate aerodrome), the system SHALL convert the
input to upper case as it is typed.

#### Scenario: Lower-case input
- **WHEN** the pilot types "lfpn" in an aerodrome field
- **THEN** the field contains "LFPN"

### Requirement: LEG-003 Leg heading
The system SHALL display "departure → arrival" in the heading of each leg, where a code that is not exactly
4 characters long is replaced with "?".

#### Scenario: Incomplete code
- **WHEN** leg 1 goes from LFPN to "LFO"
- **THEN** the heading of leg 1 displays "LFPN → ?"

### Requirement: LEG-004 Ground speed check
If the value of a ground speed field (legs and diversion) is below 60 kt, then the system SHALL mark the
field as an error with the tooltip "Vitesse sol invalide : minimum 60 kt".
While a ground speed field is empty, the system SHALL NOT mark it as an error.
The system SHALL use the entered value unchanged in the calculation.

#### Scenario: Ground speed too low
- **WHEN** the pilot enters 50 in the ground speed of leg 2
- **THEN** the field is marked as an error
- **AND** the calculation of leg 2 uses 50 kt

#### Scenario: Ground speed empty
- **WHEN** the ground speed field of leg 2 is empty
- **THEN** the field is not marked as an error
- **AND** the flight time of leg 2 is 0 min

### Requirement: LEG-005 Diversion plan
The system SHALL provide for the diversion plan the alternate aerodrome, the diversion distance (NM) and the
diversion ground speed (kt). The diversion starts from the arrival of leg 3.
When the application opens, the system SHALL set the alternate aerodrome to "LF" and the diversion ground
speed to 90 kt.

#### Scenario: Diversion values at opening
- **WHEN** the application opens
- **THEN** the alternate aerodrome contains "LF" and the diversion ground speed is 90 kt

### Requirement: LEG-006 Immediate recalculation
When an input field changes, the system SHALL immediately recalculate all the results, without a
confirmation button.

#### Scenario: Distance changed
- **WHEN** the pilot changes the distance of leg 1
- **THEN** the fuel of leg 1, the summary and the verdict are updated without any other action

### Requirement: LEG-007 Departure taken from the previous arrival
When the Vers field of leg 1 or 2 is confirmed, the system SHALL set the De field of the next leg to the same
value, overwriting its content. A field is confirmed by the pilot with the keyboard (focus lost after a
change, or Enter key) or when it is filled by a click on the map.
While the pilot is typing, the system SHALL NOT copy the value at each keystroke.
When the De field of leg 2 or 3 changes, the system SHALL NOT change the previous leg.

#### Scenario: Arrival of leg 1 confirmed
- **WHEN** the pilot enters LFOB in the Vers field of leg 1 then leaves the field
- **THEN** the De field of leg 2 contains LFOB
- **AND** the heading, the indicative distance and the map of leg 2 are updated

#### Scenario: Arrival of leg 1 filled from the map
- **WHEN** the Vers field of leg 1 is filled with LFOB by a click on the map
- **THEN** the De field of leg 2 contains LFOB

#### Scenario: Next departure already entered
- **GIVEN** the De field of leg 3 contains LFAQ
- **WHEN** the pilot confirms LFOJ in the Vers field of leg 2
- **THEN** the De field of leg 3 contains LFOJ

#### Scenario: While typing
- **WHEN** the pilot has typed "LFO" in the Vers field of leg 1 without leaving the field
- **THEN** the De field of leg 2 is unchanged

#### Scenario: Departure changed afterwards
- **GIVEN** the De field of leg 2 has been filled with LFOB
- **WHEN** the pilot enters LFOP in it and leaves the field
- **THEN** the Vers field of leg 1 still contains LFOB

### Requirement: LEG-008 Round trip
When the De field of leg 1 is confirmed, with the keyboard or by a click on the map, the system SHALL set the
Vers field of leg 3 to the same value, overwriting its content: the flight returns to its departure
aerodrome.
When the Vers field of leg 3 changes, the system SHALL NOT change leg 1.

#### Scenario: Departure of leg 1 confirmed
- **WHEN** the pilot enters LFPN in the De field of leg 1 then leaves the field
- **THEN** the Vers field of leg 3 contains LFPN
- **AND** the indicative distances of leg 3 and of the diversion are recalculated

#### Scenario: Departure of leg 1 filled from the map
- **WHEN** the De field of leg 1 is filled with LFPN by a click on the map
- **THEN** the Vers field of leg 3 contains LFPN

#### Scenario: Arrival of leg 3 changed afterwards
- **WHEN** the pilot enters LFPT in the Vers field of leg 3 then leaves the field
- **THEN** the De field of leg 1 is unchanged
