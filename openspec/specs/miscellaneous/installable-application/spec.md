# miscellaneous/installable-application Specification

## Purpose

Lets the pilot install the tool on the home screen of a tablet, a phone or a computer and open it like an
application, without a browser bar.

## Requirements

### Requirement: APP-001 Installation on the home screen
The system SHALL allow the application to be added to the home screen with its own name and its own icon.

#### Scenario: Added from Safari on iPad
- **WHEN** the pilot chooses "Sur l'écran d'accueil" in Safari
- **THEN** an icon of the application appears with the name of the tool

### Requirement: APP-002 Full-screen opening
When the application is launched from the home screen, the system SHALL open it without the browser interface.

#### Scenario: Launch from the icon
- **WHEN** the pilot touches the installed icon
- **THEN** the application opens without an address bar

### Requirement: APP-003 Access through the old address
When the old address `emport-carburant.html` is opened, the system SHALL redirect to the application.

#### Scenario: Existing bookmark
- **WHEN** the pilot opens a bookmark that points to the old address
- **THEN** the application is displayed
