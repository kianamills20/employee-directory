import express from "express";
import {
  getEmployees,
  randomEmployee,
  getEmployee,
  createEmployee,
} from "#db/employees";

const router = express.Router();

export default router;

router.get("/", fetchEmployees);
router.get("/random", fetchRandomEmployee);
router.get("/:id", fetchEmployeeById);
router.post("/", postEmployee);

function fetchRandomEmployee(request, response) {
  response.send(randomEmployee());
}

function postEmployee(request, response) {
  if(!request.body || !request.body.name){
    response.status(400).send("Invalid request: Must provide employee name.")
  }else{
  const newEmployee = createEmployee(request.body.name);
  if(newEmployee){
    response.status(201).send(JSON.stringify(newEmployee));
  }
  }
}

function fetchEmployees(request, response) {
  response.send(getEmployees());
}

function fetchEmployeeById(request, response) {
  const id = Number.parseInt(request.params.id, 10);
  const employee = getEmployee(id);
  if (employee !== undefined) {
    response.send(employee);
  } else {
    response.status(404).send("No employee found with id" + request.params.id);
  }
}
