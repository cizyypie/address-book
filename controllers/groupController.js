import Groups from "../models/Groups.js";
import view from "../views/view.js";

class GroupController {
  static create(groupName) {
    Groups.create(groupName)
      .then(() => view.success("Group created"))
      .catch((err) => view.error(err));
  }

  static update(id, groupName) {
    Groups.update(id, groupName)
      .then(() => view.success("Group updated"))
      .catch((err) => view.error(err));
  }

  static delete(id) {
    Groups.delete(id)
      .then(() => view.success("Group deleted"))
      .catch((err) => view.error(err));
  }

  static showGroups() {
    Groups.showAll()
      .then((data) => view.showGroups(data))
      .catch((err) => view.error(err));
  }
}

export default GroupController;
