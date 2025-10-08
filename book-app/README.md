# AddressBook Component Diagram

```mermaid

graph TD
App --> AddressBook

AddressBook --> SearchInput
AddressBook --> BookForm
AddressBook --> BookTable

subgraph AddressBook State
contacts((contacts))
firstName((firstName))
lastName((lastName))
phone((phone))
errors((errors))
editId((editId))
searchTerm((searchTerm))
end

AddressBook -- passes --> SearchInput
SearchInput -- updates --> searchTerm

AddressBook -- passes --> BookForm
BookForm -- inputs --> firstName
BookForm -- inputs --> lastName
BookForm -- inputs --> phone
BookForm -- displays --> errors
BookForm -- triggers --> handleAddOrEdit
BookForm -- shows --> editId

AddressBook -- passes --> BookTable
BookTable -- receives --> filteredContacts((filteredContacts))
BookTable -- triggers --> startEdit

startEdit --> editId
startEdit --> firstName
startEdit --> lastName
startEdit --> phone

handleAddOrEdit --> contacts
handleAddOrEdit --> firstName
handleAddOrEdit --> lastName
handleAddOrEdit --> phone
handleAddOrEdit --> errors
handleAddOrEdit --> editId

```

Data Flow:

contacts, searchTerm, editId, errors — зберігаються у AddressBook.

Props передаються зверху вниз:
SearchInput отримує searchTerm + setSearchTerm
BookForm отримує поля + set-функції + handleAddOrEdit
BookTable отримує contacts + startEdit

7.
Presentational Component
Container/Presentational
Props Drilling
