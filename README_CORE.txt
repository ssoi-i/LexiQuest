LexiQuest core preparation patch (not v0.0.3 release)
Copy contents into existing project root. No existing files need replacement.
PowerShell: .\.venv\Scripts\python.exe bkt.py
Tests: .\.venv\Scripts\python.exe -m unittest discover -s tests -v
No extra packages required. JSON data and BKT are not yet connected to the game UI.
BKT parameters and difficulty thresholds are provisional; assisted answers do not update mastery.
