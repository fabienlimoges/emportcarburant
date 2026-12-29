# carburant/supplements-etape-3 Specification

## Purpose

Calculates the quantities added only once, for leg 3: diversion to the alternate aerodrome, regulatory final
reserve, pilot-in-command (PIC) margin and unusable fuel.

## Requirements

### Requirement: EXTRA-001 Diversion fuel
The system SHALL calculate the diversion time as diversion distance / diversion ground speed × 60, in minutes.
If the diversion ground speed is not positive, then the system SHALL use a diversion time of 0 min.
The system SHALL calculate the diversion fuel as this time / 60 × hourly consumption, without allowance or
contingency.

#### Scenario: Diversion of 30 NM at 90 kt on F-BUPS
- **WHEN** the diversion is 30 NM at 90 kt on F-BUPS (32 L/h)
- **THEN** the diversion time is 20 min and the diversion fuel is 10.7 L

### Requirement: EXTRA-002 Day or night final reserve
The system SHALL let the pilot choose between day (final reserve of 30 min) and night (45 min), with day as
the default.
The system SHALL calculate the final reserve fuel as this duration / 60 × hourly consumption.

#### Scenario: Night flight on F-BUPS
- **WHEN** the pilot chooses "Nuit" on F-BUPS (32 L/h)
- **THEN** the final reserve is 45 min and 24.0 L

### Requirement: EXTRA-003 PIC margin
The system SHALL let the pilot enter a PIC margin in minutes, with 15 min as the default value.
The system SHALL calculate the PIC margin fuel as this duration / 60 × hourly consumption.

#### Scenario: Default margin on F-BUPS
- **WHEN** the PIC margin is 15 min on F-BUPS (32 L/h)
- **THEN** the PIC margin fuel is 8.0 L

### Requirement: EXTRA-004 Total additional fuel
The system SHALL display a time bar divided into diversion, final reserve and PIC margin, their total in
minutes and in litres, the unusable fuel of the aircraft, and the line "Total suppléments étape 3 : … +
inutilisable … = …".

#### Scenario: Additional fuel on F-BUPS
- **WHEN** on F-BUPS the diversion is 10.7 L, the day reserve 16.0 L and the margin 8.0 L
- **THEN** the total additional fuel displays "65 min · 34,7 L"
- **AND** the total line displays 34.7 L + 10.0 L of unusable fuel = 44.7 L
