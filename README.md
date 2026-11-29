# MinAndel

MinAndel is a modular mobile app for Danish housing associations. The prototype starts with a role picker for residents and board/caretaker users. Residents see resident-focused modules; board/caretaker users have access to the full feature set, including accounting. The slide-in menu includes a monthly calendar, document archive, contact list, directory of example tradespeople, accounting, party-room bookings, maintenance reports for the caretaker, general-meeting votes, and a community notice board. Users can choose which of their available modules appear in the sidebar.

## Run the app

```powershell
cd INNTproject
npm install
npm start
```

Role selection is a UI prototype, not secure authentication; it has no accounts, passwords, or server-side access control. The calendar, documents, contacts, tradespeople, accounting, notice board, and general-meeting ballots use example content. New notice-board posts, maintenance reports, votes, sidebar choices, and bookkeeping entries are held in memory while the app is open, and are lost when it restarts. Maintenance reports can include up to three selected photos, but are not sent to the caretaker. Party-room availability and bookings are demonstrations; they are not saved or sent to an association. Feature selection is free in this prototype; authentication, persistence, association-specific data, verified approvals, accounting records, voting services, maintenance-report delivery, and booking services can be connected as the app develops.
