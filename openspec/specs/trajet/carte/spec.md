# trajet/carte Specification

## Purpose

Shows the planned route on a map, to check the input visually and to support the briefing, and lets the
pilot build this route by choosing the aerodromes on the map.

## Requirements

### Requirement: MAP-001 Base map
The system SHALL display a road and topographic base map covering France, without any aeronautical layer.

#### Scenario: Application opened
- **WHEN** the pilot opens the application with network access
- **THEN** the map displays the base map over France

### Requirement: MAP-002 Legs drawn
The system SHALL display on the map a point for each known aerodrome entered, and a segment with the leg
number for each leg whose two aerodromes are known.

#### Scenario: Complete route
- **WHEN** the three legs have known departure and arrival aerodromes
- **THEN** the map displays the aerodromes and three segments numbered 1, 2 and 3

#### Scenario: Incomplete leg
- **WHEN** the arrival aerodrome of leg 2 is unknown or incomplete
- **THEN** the segment of leg 2 is not drawn and the other legs remain displayed

### Requirement: MAP-003 Diversion drawn
While the arrival of leg 3 and the alternate aerodrome are known, the system SHALL display the diversion
segment between them, in a style distinct from the legs.

#### Scenario: Diversion entered
- **WHEN** the arrival of leg 3 and the alternate aerodrome are known
- **THEN** the map displays a diversion segment visually distinct from the legs

### Requirement: MAP-004 Map updated during input
When an aerodrome code changes, the system SHALL update the map without any further action.
When the list of route aerodromes changes through keyboard input, the system SHALL fit the map view to all
the known aerodromes of the route.
When the list of route aerodromes changes through a click on the map, the system SHALL NOT change the map
view.
When the flight is reset, the system SHALL return the map to its initial view.

#### Scenario: Destination changed
- **WHEN** the pilot changes the arrival aerodrome of a leg with the keyboard
- **THEN** the map moves the point and the segment, and fits its view to the whole route

#### Scenario: Aerodrome added by a click
- **GIVEN** the pilot has moved or zoomed the map
- **WHEN** the pilot clicks on an aerodrome that is added to the route
- **THEN** the point and the segment appear, and the map view remains unchanged

#### Scenario: Flight reset
- **WHEN** the pilot resets the flight
- **THEN** the map no longer shows any point or segment of the route
- **AND** the map returns to its initial view

### Requirement: MAP-005 Source attribution
The system SHALL display on the map the attribution "© OpenStreetMap" of the base map data.

#### Scenario: Map displayed
- **WHEN** the map is displayed
- **THEN** the text "© OpenStreetMap" is visible

### Requirement: MAP-006 Calculation independent of the map
While the base map is unavailable, the system SHALL still calculate the fuel and the indicative distances.

#### Scenario: Base map service down
- **GIVEN** the aerodrome database is available
- **WHEN** the base map tiles cannot be loaded
- **THEN** the fuel summary and the indicative distances are still calculated

### Requirement: MAP-007 Configurable initial view
When the application opens, the system SHALL show on the map the area defined by the club aerodrome and a
radius in km around it, whatever the screen size.
The system SHALL allow the club aerodrome (code, latitude, longitude) and the radius to be set in the
application configuration, without changing any other code. By default, the club aerodrome is LFNG
(Montpellier - Candillargues) and the radius is 50 km.

#### Scenario: Opening with the default configuration
- **WHEN** the pilot opens the application with the default configuration
- **THEN** the map is centred on LFNG and shows at least 50 km around it, on a phone as on a computer

#### Scenario: Configuration changed
- **GIVEN** the club aerodrome is set to LFBO (Toulouse) and the radius to 30 km
- **WHEN** the application opens
- **THEN** the map is centred on LFBO and shows at least 30 km around it

### Requirement: MAP-008 Club aerodrome always displayed
The system SHALL display the point and the code of the club aerodrome at every map scale, highlighted
compared with the other aerodromes.
If codes overlap, then the system SHALL NOT hide the point or the code of the club aerodrome.

#### Scenario: Map zoomed out
- **WHEN** the pilot zooms out until the whole of France is visible
- **THEN** the point and the code of LFNG remain displayed, while neighbouring codes are hidden

### Requirement: MAP-009 Database aerodromes displayed
While the aerodrome database is available, the system SHALL display on the map each aerodrome of the
database with its code.
If codes overlap, then the system SHALL hide them, except the code of the club aerodrome.
The system SHALL keep the route aerodromes visible above the others, in their own style.
While the mouse pointer is over an aerodrome on a computer, the system SHALL display it as a pointing hand.

#### Scenario: Database loaded
- **WHEN** the aerodrome database is loaded
- **THEN** the map displays the aerodromes of the database, including those that are not on the route

#### Scenario: Pointer over an aerodrome
- **WHEN** the pilot moves the mouse over an aerodrome
- **THEN** the pointer becomes a pointing hand, and returns to its usual shape away from the aerodromes

#### Scenario: Database unavailable
- **WHEN** the aerodrome database is unavailable
- **THEN** the map displays only the elements of the route, and a click on the map changes no field

### Requirement: MAP-010 Field filled by a click
When the pilot clicks on an aerodrome that is in none of the aerodrome fields, the system SHALL write its
code in the first aerodrome field whose code is not in the database, in the order De 1, Vers 1, De 2,
Vers 2, De 3, Vers 3, then the alternate aerodrome.
When a field is filled by a click, the system SHALL process it like an input confirmed with the keyboard:
recalculation, code check and leg chaining.

#### Scenario: Form as opened
- **GIVEN** the aerodrome fields contain "LF"
- **WHEN** the pilot clicks on LFMT
- **THEN** the De field of leg 1 contains LFMT
- **AND** the Vers field of leg 3 contains LFMT (round trip)

#### Scenario: Round trip built in four clicks
- **GIVEN** the form is as opened
- **WHEN** the pilot clicks successively on LFMT, LFNG, LFTW then LFMV
- **THEN** leg 1 goes from LFMT to LFNG, leg 2 from LFNG to LFTW, leg 3 from LFTW to LFMT
- **AND** the alternate aerodrome contains LFMV

#### Scenario: Unknown code treated as empty
- **GIVEN** the De field of leg 1 contains LFMT and its Vers field contains LFZZ, which is not in the database
- **WHEN** the pilot clicks on LFNG
- **THEN** the Vers field of leg 1 contains LFNG

### Requirement: MAP-011 Aerodrome removed by a click
When the pilot clicks on an aerodrome that is already in one or more aerodrome fields, the system SHALL set
each of these fields back to "LF", even when all the fields are filled, and SHALL NOT change the other
fields. A leg can therefore not go from an aerodrome to itself through clicks.

#### Scenario: Second click on the arrival just added
- **GIVEN** leg 1 departs from LFMT
- **WHEN** the pilot clicks twice in a row on LFNG
- **THEN** the first click fills Vers 1 and De 2 with LFNG, and the second sets them back to "LF"

#### Scenario: Second click on the departure aerodrome
- **GIVEN** De 1 and Vers 3 contain LFMT
- **WHEN** the pilot clicks on LFMT
- **THEN** De 1 and Vers 3 contain "LF", and the next click on an aerodrome fills De 1

#### Scenario: Stopover replaced in a full form
- **GIVEN** all the fields are filled and leg 1 goes from LFMT to LFNG
- **WHEN** the pilot clicks on LFNG then on LFMU
- **THEN** leg 1 goes from LFMT to LFMU and leg 2 departs from LFMU

### Requirement: MAP-012 Full form
While all the aerodrome fields (De and Vers of the three legs, alternate aerodrome) contain a code known in
the database, when the pilot clicks on an aerodrome that is in none of them, the system SHALL NOT change any
field.

#### Scenario: Click on a full form
- **GIVEN** all the aerodrome fields contain a known code
- **WHEN** the pilot clicks on an aerodrome that is in none of them
- **THEN** no field is changed and the results are unchanged

### Requirement: MAP-013 Click tolerance
When the pilot clicks on the map, the system SHALL select the database aerodrome nearest to the point
touched, within an area of about 20 pixels around this point.
If there is no aerodrome in this area, then the system SHALL NOT change any field.

#### Scenario: Click beside an aerodrome
- **WHEN** the pilot touches the map 8 pixels from the point of LFMT, with no other aerodrome nearer
- **THEN** LFMT is selected

#### Scenario: Two aerodromes close together
- **WHEN** two aerodromes are within the click area
- **THEN** the one nearest to the point touched is selected

#### Scenario: Click far from any aerodrome
- **WHEN** the pilot clicks on an area of the map with no aerodrome nearby
- **THEN** no field is changed
