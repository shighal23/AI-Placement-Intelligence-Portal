import requests


def get_jobs():
    url = "https://remotive.com/api/remote-jobs"

    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()

        data = response.json()

        jobs = []

        for job in data.get("jobs", [])[:20]:
            jobs.append({
                "id": job.get("id"),
                "title": job.get("title"),
                "company": job.get("company_name"),
                "location": job.get("candidate_required_location"),
                "type": job.get("job_type"),
                "description": job.get("description", "")[:500],
                "url": job.get("url")
            })

        return jobs

    except Exception as e:
        print("Jobs API Error:", e)
        return []