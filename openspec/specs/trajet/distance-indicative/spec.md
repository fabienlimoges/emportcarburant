# trajet/distance-indicative Specification

## Purpose

Offers a first distance for each leg and for the diversion, calculated in a straight line between the
aerodromes, which the pilot can replace with their own value.

## Requirements

### Requirement: DIST-001 Direct distance calculated
While the two aerodromes of a leg or of the diversion are known, the system SHALL calculate the great-circle
distance between them in nautical miles, rounded to the nearest unit. The diversion starts from the arrival
of leg 3.

#### Scenario: Leg with two known aerodromes
- **WHEN** the departure and arrival aerodromes of a leg are known
- **THEN** the system calculates the direct distance between them, in rounded NM

#### Scenario: Missing aerodrome
- **WHEN** one of the two aerodromes of a leg is unknown or incomplete
- **THEN** no direct distance is calculated for this leg

### Requirement: DIST-002 Direct distance always displayed
While a direct distance is calculated, the system SHALL display it beside the distance field, whether the
field is pre-filled or entered by the pilot.

#### Scenario: Distance replaced by the pilot
- **GIVEN** the direct distance is 42 NM
- **WHEN** the pilot has entered their own distance
- **THEN** the text "direct : 42 NM" remains visible beside the field

### Requirement: DIST-003 Indicative pre-filling
While the pilot has not changed a distance field, the system SHALL fill it with the direct distance, and
SHALL empty it when the direct distance can no longer be calculated.
The system SHALL use this value in the fuel calculation like an entered value.

#### Scenario: Aerodromes entered
- **GIVEN** the pilot has not changed the distance field
- **WHEN** the two aerodromes become known
- **THEN** the field contains the direct distance and the fuel summary takes it into account

#### Scenario: Aerodrome erased
- **GIVEN** the pilot has not changed the distance field
- **WHEN** one of the aerodromes becomes unknown
- **THEN** the field is emptied

### Requirement: DIST-004 Distance replaced by the pilot
While a distance field contains a value entered by the pilot, the system SHALL NOT overwrite it with the
calculated distance, even when the aerodromes change.

#### Scenario: Aerodrome changed after input
- **GIVEN** the pilot has entered 58 NM
- **WHEN** the pilot changes the arrival aerodrome of the leg
- **THEN** the field keeps 58 NM and the direct distance displayed is updated

### Requirement: DIST-005 Return to the calculated distance
While the pilot has replaced the distance and a direct distance exists, the system SHALL offer an action
that puts the direct distance back in the field and turns pre-filling on again.

#### Scenario: Return to the calculation
- **GIVEN** the pilot has changed a distance field
- **WHEN** the pilot uses the action to return to the calculation
- **THEN** the field takes the direct distance again and follows aerodrome changes again

### Requirement: DIST-006 Input mode reset
When the flight is reset, the system SHALL set all the distance fields back to indicative pre-filling.

#### Scenario: Reset after manual input
- **GIVEN** the pilot has replaced distances
- **WHEN** the pilot resets the flight
- **THEN** all the distance fields are pre-filled by the calculation again
