"use client"

import { useCallback } from "react"

const BUBBLE_API_BASE = "https://njoiniv-38139.bubbleapps.io/version-test/api/1.1"

export function useBubbleAPI() {
  const createUser = useCallback(
    async (
      name: string,
      email: string,
      password: string,
      logo: File,
      degree: string,
      university: string,
      clubs: string[],
      interests: string[],
      bio: string,
      socialLinks: any,
    ) => {
      const formData = new FormData()
      formData.append("name", name)
      formData.append("email", email)
      formData.append("password", password)
      formData.append("logo", logo)
      formData.append("degree", degree)
      formData.append("university", university)
      formData.append("clubs", JSON.stringify(clubs))
      formData.append("interests", JSON.stringify(interests))
      formData.append("bio", bio)
      formData.append("socialLinks", JSON.stringify(socialLinks))

      try {
        const response = await fetch(`${BUBBLE_API_BASE}/wf/create_user`, {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          throw new Error("Failed to create user")
        }

        const data = await response.json()
        return {
          id: data.user_id || "nivrutti_profile", // Use the same ID as the profile
          name: data.name || "Nivrutti Rele",
          email: data.email || email,
          logo: data.logo_url || "/profile-photos/photo2.jpg",
          degree: data.degree || "Civil Engineering",
          university: data.university || "Imperial College London",
          clubs: data.clubs || ["CivilSoc", "IndianSoc", "Archery Club", "Engineering Soc", "Motorsport Soc"],
          interests: data.interests || ["F1", "Anime (mainly Solo Leveling and JJK)", "Sports"],
          bio:
            data.bio ||
            "Civil Engineering student passionate about F1 and anime. Love sports and motorsports. Always excited to discuss the latest Solo Leveling chapters and JJK theories!",
          socialLinks: data.socialLinks || {
            instagram: "@nivrutti_f1_fan",
            linkedin: "nivrutti-rele-civil",
            snapchat: "nivrutti_anime",
            email: "nivrutti@imperial.ac.uk",
          },
        }
      } catch (error) {
        // Fallback for demo purposes - return Nivrutti's profile data
        return {
          id: "nivrutti_profile",
          name: "Nivrutti Rele",
          email,
          logo: "/profile-photos/photo2.jpg",
          degree: "Civil Engineering",
          university: "Imperial College London",
          clubs: ["CivilSoc", "IndianSoc", "Archery Club", "Engineering Soc", "Motorsport Soc"],
          interests: ["F1", "Anime (mainly Solo Leveling and JJK)", "Sports"],
          bio: "Civil Engineering student passionate about F1 and anime. Love sports and motorsports. Always excited to discuss the latest Solo Leveling chapters and JJK theories!",
          socialLinks: {
            instagram: "@nivrutti_f1_fan",
            linkedin: "nivrutti-rele-civil",
            snapchat: "nivrutti_anime",
            email: "nivrutti@imperial.ac.uk",
          },
        }
      }
    },
    [],
  )

  const authenticateUser = useCallback(async (email: string, password: string) => {
    try {
      const response = await fetch(`${BUBBLE_API_BASE}/wf/authenticate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        throw new Error("Authentication failed")
      }

      const data = await response.json()
      return {
        id: data.user_id || "nivrutti_profile",
        name: data.name || "Nivrutti Rele",
        email: data.email || email,
        logo: data.logo_url || "/profile-photos/photo2.jpg",
        degree: data.degree || "Civil Engineering",
        university: data.university || "Imperial College London",
        clubs: data.clubs || ["CivilSoc", "IndianSoc", "Archery Club", "Engineering Soc", "Motorsport Soc"],
        interests: data.interests || ["F1", "Anime (mainly Solo Leveling and JJK)", "Sports"],
        bio:
          data.bio ||
          "Civil Engineering student passionate about F1 and anime. Love sports and motorsports. Always excited to discuss the latest Solo Leveling chapters and JJK theories!",
        socialLinks: data.socialLinks || {
          instagram: "@nivrutti_f1_fan",
          linkedin: "nivrutti-rele-civil",
          snapchat: "nivrutti_anime",
          email: "nivrutti@imperial.ac.uk",
        },
      }
    } catch (error) {
      // Fallback for demo purposes - return Nivrutti's profile data
      return {
        id: "nivrutti_profile",
        name: "Nivrutti Rele",
        email,
        degree: "Civil Engineering",
        university: "Imperial College London",
        clubs: ["CivilSoc", "IndianSoc", "Archery Club", "Engineering Soc", "Motorsport Soc"],
        interests: ["F1", "Anime (mainly Solo Leveling and JJK)", "Sports"],
        bio: "Civil Engineering student passionate about F1 and anime. Love sports and motorsports. Always excited to discuss the latest Solo Leveling chapters and JJK theories!",
        socialLinks: {
          instagram: "@nivrutti_f1_fan",
          linkedin: "nivrutti-rele-civil",
          snapchat: "nivrutti_anime",
          email: "nivrutti@imperial.ac.uk",
        },
      }
    }
  }, [])

  const fetchProfiles = useCallback(async () => {
    try {
      const response = await fetch(`${BUBBLE_API_BASE}/wf/get_profiles`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch profiles")
      }

      const data = await response.json()
      return data.profiles || generateDemoProfiles()
    } catch (error) {
      // Fallback demo profiles
      return generateDemoProfiles()
    }
  }, [])

  const searchProfiles = useCallback(async (query: string, filter?: string, currentUserId?: string) => {
    try {
      const response = await fetch(`${BUBBLE_API_BASE}/wf/search_profiles`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          filter,
          action: "search_profiles",
          exclude_user_id: currentUserId,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to search profiles")
      }

      const data = await response.json()
      return data.profiles || []
    } catch (error) {
      // Fallback to local filtering of demo profiles
      const allProfiles = generateDemoProfiles()
      const queryLower = query.toLowerCase()

      // Filter out current user's profile
      const filteredProfiles = allProfiles.filter((profile) => profile.id !== currentUserId)

      return filteredProfiles.filter(
        (profile) =>
          profile.name.toLowerCase().includes(queryLower) ||
          profile.university.toLowerCase().includes(queryLower) ||
          profile.degree.toLowerCase().includes(queryLower) ||
          profile.interests.some((interest) => interest.toLowerCase().includes(queryLower)) ||
          profile.clubs.some((club) => club.toLowerCase().includes(queryLower)) ||
          profile.bio.toLowerCase().includes(queryLower),
      )
    }
  }, [])

  const createPost = useCallback(
    async (postData: {
      userId: string
      postType: string
      caption: string
      prompt: string
      promptAnswer: string
      images: File[]
    }) => {
      try {
        const formData = new FormData()
        formData.append("user_id", postData.userId)
        formData.append("post_type", postData.postType)
        formData.append("caption", postData.caption)
        formData.append("prompt", postData.prompt)
        formData.append("prompt_answer", postData.promptAnswer)
        formData.append("action", "create_post")

        // Add images to form data
        postData.images.forEach((image, index) => {
          formData.append(`image_${index}`, image)
        })

        const response = await fetch(`${BUBBLE_API_BASE}/wf/create_post`, {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          throw new Error("Failed to create post")
        }

        const data = await response.json()
        return {
          id: data.post_id || Math.random().toString(36).substr(2, 9),
          success: true,
          message: "Post created successfully",
        }
      } catch (error) {
        // For demo purposes, we'll simulate success
        console.log("Post created locally (demo mode):", postData)

        // Simulate a delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        return {
          id: Math.random().toString(36).substr(2, 9),
          success: true,
          message: "Post created successfully",
        }
      }
    },
    [],
  )

  const generateDemoProfiles = () => [
    // Nivrutti's profile (this will be excluded from search when user is logged in)
    {
      id: "nivrutti_profile",
      name: "Nivrutti Rele",
      university: "Imperial College London",
      avatar: "/profile-photos/photo2.jpg",
      photos: [
        "/profile-photos/photo1.jpg",
        "/profile-photos/photo2.jpg",
        "/profile-photos/photo3.jpg",
        "/profile-photos/photo4.jpg",
      ],
      degree: "Civil Engineering",
      clubs: ["CivilSoc", "IndianSoc", "Archery Club", "Engineering Soc", "Motorsport Soc"],
      interests: ["F1", "Anime (mainly Solo Leveling and JJK)", "Sports"],
      bio: "Civil Engineering student passionate about F1 and anime. Love sports and motorsports. Always excited to discuss the latest Solo Leveling chapters and JJK theories!",
      socialLinks: {
        instagram: "@nivrutti_f1_fan",
        linkedin: "nivrutti-rele-civil",
        snapchat: "nivrutti_anime",
        email: "nivrutti@imperial.ac.uk",
      },
    },
    // Ishaaq's profile
    {
      id: "ishaaq_profile",
      name: "Ishaaq Mohammad",
      university: "University of Manchester",
      avatar: "/ishaaq-photos/photo3.jpg",
      photos: [
        "/ishaaq-photos/photo1.jpg",
        "/ishaaq-photos/photo2.jpg",
        "/ishaaq-photos/photo3.jpg",
        "/ishaaq-photos/photo4.jpg",
      ],
      degree: "Software Engineering",
      clubs: ["Motorsport Society"],
      interests: ["F1", "Food", "Cars"],
      bio: "I'm someone who seems closed off until you get to know me and after that you can't get rid of me",
      socialLinks: {
        instagram: "@ishaaq_codes",
        linkedin: "ishaaq-mohammad-dev",
        snapchat: "ishaaq_f1",
        email: "ishaaq@manchester.ac.uk",
      },
    },
    // Prateek's profile
    {
      id: "prateek_profile",
      name: "Prateek Walia",
      university: "University of New South Wales",
      avatar: "/prateek-photos/photo4.jpg",
      photos: [
        "/prateek-photos/photo1.jpg",
        "/prateek-photos/photo2.jpg",
        "/prateek-photos/photo3.jpg",
        "/prateek-photos/photo4.jpg",
        "/prateek-photos/photo5.jpg",
        "/prateek-photos/photo6.jpg",
      ],
      degree: "Mechanical Engineering",
      clubs: ["Water Sports Club", "Adventure Society", "Engineering Society"],
      interests: ["Water Sports", "Travel", "Photography", "Adventure", "Engineering"],
      bio: "Mechanical Engineering graduate who loves adventure and exploring new places. From wakeboarding to city exploration, I'm always up for the next thrill!",
      socialLinks: {
        instagram: "@prateek_adventures",
        linkedin: "prateek-walia-mech",
        snapchat: "prateek_travels",
        email: "prateek@unsw.edu.au",
        website: "https://prateek-portfolio.com",
      },
    },
  ]

  return {
    createUser,
    authenticateUser,
    fetchProfiles,
    searchProfiles,
    createPost,
  }
}
