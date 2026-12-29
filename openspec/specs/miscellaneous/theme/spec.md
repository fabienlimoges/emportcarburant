# miscellaneous/theme Specification

## Purpose

Lets the pilot display the application in a light or dark theme depending on the conditions of use, and finds
this choice again at the next opening on the same device.

## Requirements

### Requirement: THEME-001 Light / dark switch
The system SHALL display the application in the light theme by default.
When the pilot clicks on the theme button, the system SHALL switch between the light and dark themes.
The system SHALL show on this button the theme it switches to ("Sombre" or "Clair").

#### Scenario: Switch to the dark theme
- **GIVEN** the light theme is displayed
- **WHEN** the pilot clicks on "Sombre"
- **THEN** the application switches to the dark theme and the button displays "Clair"

### Requirement: THEME-002 Theme remembered
When the pilot chooses a theme, the system SHALL remember it on the device.
When the application opens, the system SHALL apply the remembered theme.

#### Scenario: Reopening after choosing the dark theme
- **GIVEN** the pilot has chosen the dark theme
- **WHEN** the pilot reopens the application on the same device
- **THEN** the application opens in the dark theme
