import fetch from "node-fetch";
import { readFileSync } from "fs";
import { homedir } from "os";
import { join } from "path";

interface BitbucketConfig {
  default?: {
    auth?: {
      user?: string;
      token?: string;
    };
  };
}

export class BitbucketClient {
  private baseUrl = "https://api.bitbucket.org/2.0";
  private auth: { username: string; password: string } | null = null;

  constructor() {
    this.loadConfig();
  }

  private loadConfig() {
    try {
      // Try to load from ~/.bitbucketconfigrc (same as bitbucket-cmd)
      const configPath = join(homedir(), ".bitbucketconfigrc");
      const configContent = readFileSync(configPath, "utf-8");
      const config: BitbucketConfig = JSON.parse(configContent);

      if (config.default?.auth?.user && config.default?.auth?.token) {
        // Token format is typically "username:token"
        const [username, token] = config.default.auth.token.split(":");
        this.auth = {
          username: username || config.default.auth.user,
          password: token || config.default.auth.token,
        };
      }
    } catch (error) {
      console.error(
        "Warning: Could not load Bitbucket config from ~/.bitbucketconfigrc"
      );
      console.error(
        "You can configure authentication by running: bitbucket config"
      );
      console.error(
        "Or set environment variables: BITBUCKET_USERNAME and BITBUCKET_APP_PASSWORD"
      );

      // Fallback to environment variables
      const username = process.env.BITBUCKET_USERNAME;
      const password = process.env.BITBUCKET_APP_PASSWORD;

      if (username && password) {
        this.auth = { username, password };
      }
    }
  }

  private async makeRequest(endpoint: string): Promise<any> {
    if (!this.auth) {
      throw new Error(
        "Bitbucket authentication not configured. Please set up ~/.bitbucketconfigrc or environment variables."
      );
    }

    const url = `${this.baseUrl}${endpoint}`;
    const authHeader = `Basic ${Buffer.from(
      `${this.auth.username}:${this.auth.password}`
    ).toString("base64")}`;

    const response = await fetch(url, {
      headers: {
        Authorization: authHeader,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Bitbucket API error (${response.status}): ${errorText}`
      );
    }

    // For diff endpoint (not diffstat), return text
    if (endpoint.endsWith("/diff")) {
      return response.text();
    }

    return response.json();
  }

  async getPRDiff(
    workspace: string,
    repoSlug: string,
    prId: number
  ): Promise<string> {
    const endpoint = `/repositories/${workspace}/${repoSlug}/pullrequests/${prId}/diff`;
    return this.makeRequest(endpoint);
  }

  async getPRDiffstat(
    workspace: string,
    repoSlug: string,
    prId: number
  ): Promise<any> {
    const endpoint = `/repositories/${workspace}/${repoSlug}/pullrequests/${prId}/diffstat`;
    return this.makeRequest(endpoint);
  }

  async getPRInfo(
    workspace: string,
    repoSlug: string,
    prId: number
  ): Promise<any> {
    const endpoint = `/repositories/${workspace}/${repoSlug}/pullrequests/${prId}`;
    return this.makeRequest(endpoint);
  }
}
