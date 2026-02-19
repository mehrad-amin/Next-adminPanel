import UsersPage from "../../ui/dashboard/users/UsersPage";
const Users = async (props) => {
  const query = await props.searchParams;
  return <UsersPage searchParams={query} />;
};

export default Users;
