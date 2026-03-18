const args = process.argv.slice(2) 
// slice(2) removes 'node' and 'main.js'
// now args[0] = 'create', args[1] = 'Contact', etc.

if (args[0] === 'create' && args[1] === 'Contact') {
  contactController.createContact(args[2], args[3], args[4], args[5])
  // args[2] = name → 'John'
  // args[3] = phoneNumber → '08123'
  // args[4] = company → 'Google'
  // args[5] = email → 'john@gmail.com'
}



/*
====================
ADDRESS BOOK COMMAND
====================

> node main.js create Contact <name> <phoneNumber> <company> <email>
> node main.js update Contact <id> <name> <phoneNumber> <company> <email>
> node main.js delete Contact <id>
> node main.js showContact
> node main.js create Groups <groupName>
> node main.js update Groups <id> <groupName>
> node main.js delete Groups <id>
> node main.js showGroups
> node main.js create ContactGroups <contactId> <groupId>
> node main.js update ContactGroups <id> <contactId> <groupId>
> node main.js delete ContactGroups <id> 
> node main.js help

*/