package com.testaia.service;

import okhttp3.*;
import com.google.gson.*;

public class AIService {

    private static final String API_KEY = "***REMOVED***";
    private static final String URL = "https://api.groq.com/openai/v1/chat/completions";

    public static String gerarRecomendacao(String texto) throws Exception {

        OkHttpClient client = new OkHttpClient();

        JsonObject body = new JsonObject();
        body.addProperty("model", "llama-3.1-8b-instant");

        JsonArray messages = new JsonArray();
        JsonObject msg = new JsonObject();
        msg.addProperty("role", "user");
        msg.addProperty("content", "Leia o exame abaixo e gere recomendações médicas claras:\n\n" + texto);
        messages.add(msg);

        body.add("messages", messages);

        Request request = new Request.Builder()
                .url(URL)
                .addHeader("Authorization", "Bearer " + API_KEY)
                .post(RequestBody.create(body.toString(), MediaType.parse("application/json")))
                .build();

        Response response = client.newCall(request).execute();

        String json = response.body().string();

        JsonObject obj = JsonParser.parseString(json).getAsJsonObject();
        return obj.getAsJsonArray("choices")
                  .get(0).getAsJsonObject()
                  .get("message").getAsJsonObject()
                  .get("content").getAsString();
    }
}
