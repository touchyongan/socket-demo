package com.example.socket_demo.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class ChatController {

    @MessageMapping("/chat/{group}")
    @SendTo("/chat/1111")
    public String chat(@PathVariable("group") String group) {
        //  -> dest : /topic/chat/kmaker
        return "Reply";
    }

}
