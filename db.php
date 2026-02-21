<?php
$conn = new mysqli("localhost", "root", "", "bank_simulation");

if ($conn->connect_error) {
    die("Connection failed");
}
?>