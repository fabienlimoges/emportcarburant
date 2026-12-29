# carburant/bilan-emport Specification

## Purpose

Summarises the regulatory fuel to carry at the parking stand and the minimum to have on board at the
departure of leg 3, which is the objective of the navigation exercise (reference NCO.OP.125).

## Requirements

### Requirement: FUEL-001 Summary details
The system SHALL list in the fuel summary the fuel of each of the three legs, the diversion with the code of
the alternate aerodrome, the final reserve with its duration, the PIC margin with its duration and the
unusable fuel.
If the alternate aerodrome code is not exactly 4 characters long, then the system SHALL display it as "–".

#### Scenario: Incomplete alternate aerodrome
- **WHEN** the alternate aerodrome contains "LF"
- **THEN** the diversion line of the fuel summary displays "Diversion vers –"

### Requirement: FUEL-002 Regulatory fuel at the parking stand
The system SHALL calculate the regulatory fuel at the parking stand as the sum of the fuel of the three legs,
the diversion, the final reserve, the PIC margin and the unusable fuel, rounded up to the next litre.

#### Scenario: Rounded up to the next litre
- **WHEN** the sum is 123.2 L
- **THEN** the regulatory fuel displayed is "124 L"

### Requirement: FUEL-003 Minimum at the departure of leg 3
The system SHALL display the regulatory minimum on board at the departure of leg 3: fuel of leg 3, plus
diversion, final reserve, PIC margin and unusable fuel, to a tenth of a litre.

#### Scenario: Minimum at the departure of leg 3
- **WHEN** leg 3 is 30.0 L and the additional fuel with the unusable fuel is 44.7 L
- **THEN** the minimum at the departure of leg 3 displayed is "74,7 L"
