package com.example.hologram;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class DisplayController {
private String displayText = "";
    private int motorSpeed = 0;
    private double rpm = 0;

    @PostMapping("/display")
    public String setDisplayText(@RequestBody String text) {
        this.displayText = text;
        return "Text updated: " + text;
    }

    @GetMapping("/display")
    public String getDisplayText() {
        return displayText;
    }

    @PostMapping("/motor")
    public String setMotorSpeed(@RequestBody String speed) {
        this.motorSpeed = Integer.parseInt(speed);
        return "Motor speed set to " + motorSpeed + "%";
    }

    @GetMapping("/motor")
    public int getMotorSpeed() {
        return motorSpeed;
    }

    @PostMapping("/rpm")
    public String receiveRPM(@RequestBody String rpmValue) {
        this.rpm = Double.parseDouble(rpmValue);
        return "RPM updated";
    }

    @GetMapping("/rpm")
    public double sendRPM() {
        return rpm;
    }
}





