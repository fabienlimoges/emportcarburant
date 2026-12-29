# referentiel-aerodromes Specification

## Purpose

Provides the coordinates and the name of the French aerodromes that have an ICAO code, to place the legs on
the map and calculate the indicative distances.

## Requirements

### Requirement: AERO-001 Database of French aerodromes with an ICAO code
The system SHALL have a database containing, for each French aerodrome with an ICAO code, its code, latitude,
longitude and name.
The system SHALL exclude from the database the aerodromes without an ICAO code.

#### Scenario: ICAO aerodrome present
- **WHEN** the pilot enters the code of a French aerodrome with an ICAO code (for example LFPG)
- **THEN** the system finds its coordinates and its name

#### Scenario: Airfield without an ICAO code absent
- **WHEN** a French airfield has no ICAO code in the source
- **THEN** it is not in the database

### Requirement: AERO-002 Loading at opening with a one-day cache
When the application opens, if there is no local copy less than 24 hours old, then the system SHALL load the
database from the source.
When the application opens, if there is a local copy less than 24 hours old, then the system SHALL use it
without any network call.

#### Scenario: First opening
- **GIVEN** there is no local copy of the database
- **WHEN** the pilot opens the application
- **THEN** the database is downloaded, then kept as a local copy

#### Scenario: Reopening within the day
- **WHEN** the pilot reopens the application less than 24 hours after the last loading
- **THEN** the database is read from the local copy, without any download

#### Scenario: Local copy expired
- **WHEN** the pilot opens the application more than 24 hours after the last loading
- **THEN** the database is downloaded again and the local copy is replaced

### Requirement: AERO-003 Fallback when loading fails
If the download fails, then the system SHALL use the existing local copy, whatever its age.

#### Scenario: Source unreachable with an old copy
- **GIVEN** there is a local copy more than 24 hours old
- **WHEN** the download fails
- **THEN** the system uses this local copy

### Requirement: AERO-004 Database unavailable
If there is neither a database nor a local copy, then the system SHALL display that the aerodrome database is
unavailable, and SHALL NOT report any unknown code. The fuel calculation and the manual input of distances
remain possible.

#### Scenario: First opening without network access to the source
- **GIVEN** there is no local copy of the database
- **WHEN** the download fails
- **THEN** a message states that the aerodrome database is unavailable
- **AND** no aerodrome field is reported as unknown and the fuel summary is still calculated

### Requirement: AERO-005 Unknown code reported
While the database is available, if an aerodrome field (De, Vers, Diversion) contains 4 characters that are
not in the database, then the system SHALL mark it as an error, with the message "Aérodrome inconnu".
If a code is less than 4 characters long, then the system SHALL NOT mark it as an error.

#### Scenario: Complete unknown code
- **WHEN** the pilot enters LFZZ, which is not in the database
- **THEN** the field is marked as an error with the message "Aérodrome inconnu"

#### Scenario: Code being typed
- **WHEN** the field contains LFP
- **THEN** the field is not marked as an error

#### Scenario: Code corrected
- **WHEN** the pilot replaces an unknown code with a known code
- **THEN** the error mark disappears

#### Scenario: Database loaded after input
- **GIVEN** the pilot has entered codes before the database has finished loading
- **WHEN** the database becomes available
- **THEN** the codes are checked immediately
