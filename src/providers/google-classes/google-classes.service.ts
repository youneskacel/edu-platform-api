import { Injectable } from "@nestjs/common";
import { OAuth2Client } from "google-auth-library";
import { classroom_v1, google } from "googleapis";

import { ConfigurationService } from "../../modules/configurations/configuration.service";

@Injectable()
export class GoogleClassesService {
  private oauth2Client: OAuth2Client;

  constructor(private configService: ConfigurationService) {
    this.oauth2Client = new google.auth.OAuth2(
      this.configService.get("GOOGLE_AUTH_CLIENT_ID"),
      this.configService.get("GOOGLE_AUTH_CLIENT_SECRET"),
      this.configService.get("GOOGLE_AUTH_CALLBACK_URL")
    );
  }

  async listCourses(access_token: string): Promise<classroom_v1.Schema$Course[]> {
    try {
      this.oauth2Client.setCredentials({ access_token });

      const classroom = google.classroom({ version: "v1", auth: this.oauth2Client });

      const { data } = await classroom.courses.list();

      return data.courses || [];
    } catch (e) {
      console.log(e);
    }
  }

  async listStudent(access_token: string, courseId: string): Promise<classroom_v1.Schema$Student[]> {
    try {
      this.oauth2Client.setCredentials({ access_token });

      const classroom = google.classroom({ version: "v1", auth: this.oauth2Client });

      const { data } = await classroom.courses.students.list({ courseId });

      return data.students || [];
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  }
}
