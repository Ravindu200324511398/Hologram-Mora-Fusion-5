package com.example.hologram;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
@RequestMapping("/api/display")
@CrossOrigin("*")
public class DisplayController {
private String displayText = "HELLO";

    @GetMapping
    public String getDisplayText() {
        return displayText;
    }

    @PostMapping
    public String setDisplayText(@RequestBody String text) {
        displayText = text;
        System.out.println("New text: " + text);
        return "OK";
    }
}





