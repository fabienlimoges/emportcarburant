# miscellaneous/reset-and-printing Specification

## Purpose

Lets the pilot start again from a blank flight without reloading the application, and print the fuel summary
and the pilot indicators for the flight file.

## Requirements

### Requirement: FLIGHT-001 Reset confirmation
When the pilot clicks on the "Réinitialiser le vol" button, the system SHALL ask for confirmation in a dialog
box within the page, with the choices "Annuler" and "Réinitialiser".
When the pilot cancels or clicks outside the dialog box, the system SHALL NOT change the flight.

#### Scenario: Reset cancelled
- **WHEN** the pilot clicks on "Réinitialiser le vol" then on "Annuler"
- **THEN** all the fields keep their value

### Requirement: FLIGHT-002 Effect of the reset
When the pilot confirms the reset, the system SHALL set the De, Vers and alternate aerodrome fields back to
"LF", empty the distances and the ground speeds of the legs and of the diversion, and set the contingency
back to 10%.
When the pilot confirms the reset, the system SHALL NOT change the aircraft, the PIC margin, the day/night
choice or the fuel on board.

#### Scenario: Reset confirmed
- **GIVEN** a flight entered on F-HFNG with a margin of 20 min
- **WHEN** the pilot confirms the reset
- **THEN** the aerodromes are "LF", the distances and ground speeds are empty, the contingency is 10%
- **AND** F-HFNG and the margin of 20 min are kept

### Requirement: FLIGHT-003 Summary printed
When the pilot clicks on the "Imprimer le bilan" button, the system SHALL open the browser print dialog.
The system SHALL include in the printed page only the title and its reference lines (NCO.OP.125, objective),
the fuel summary and the pilot indicators with the verdict, without buttons.

#### Scenario: Printing
- **WHEN** the pilot clicks on "Imprimer le bilan"
- **THEN** the print preview shows the title, its reference, the fuel summary and the pilot indicators
- **AND** the map, the legs and the buttons are not in it
