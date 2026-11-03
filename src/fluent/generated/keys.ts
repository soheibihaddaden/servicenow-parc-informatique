import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_attribution_create: {
                        table: 'sys_security_acl'
                        id: 'd54b4a860fc3493ebe5508991630b567'
                    }
                    acl_attribution_delete: {
                        table: 'sys_security_acl'
                        id: '3619d242d33c4ddfb7bb309bede24578'
                    }
                    acl_attribution_read: {
                        table: 'sys_security_acl'
                        id: 'd207731f48aa4fec9bec7dc2cdb7367a'
                    }
                    acl_attribution_write: {
                        table: 'sys_security_acl'
                        id: '66cd28706e54492a9e35842280dcdd9f'
                    }
                    acl_licence_create: {
                        table: 'sys_security_acl'
                        id: '9a8572918f7b4f3fa670a2d7d18926a8'
                    }
                    acl_licence_delete: {
                        table: 'sys_security_acl'
                        id: '752f1785976b49a8a33fbdcd93e90e59'
                    }
                    acl_licence_read: {
                        table: 'sys_security_acl'
                        id: 'dd376d6533fd45cf8dc6c4d5ace2f00e'
                    }
                    acl_licence_write: {
                        table: 'sys_security_acl'
                        id: '77536199a00c4583ad07b5fa1c00dafb'
                    }
                    acl_materiel_create: {
                        table: 'sys_security_acl'
                        id: '566979c0437249c28df7a8e6bbf557ac'
                    }
                    acl_materiel_delete: {
                        table: 'sys_security_acl'
                        id: 'a8172f1d855e4e02bfd5316fd17df96c'
                    }
                    acl_materiel_read: {
                        table: 'sys_security_acl'
                        id: 'c0cb59eaa3204a198ffee96b1c5b2ea0'
                    }
                    acl_materiel_write: {
                        table: 'sys_security_acl'
                        id: 'b28930d23b7a4236b7cbbb9d8870bb22'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'b7e77392277349b3877d8fe214299a96'
                    }
                    br_attribution_compteur: {
                        table: 'sys_script'
                        id: '78b52fab60e74e8b85d03e3b6972afd1'
                    }
                    br_attribution_controle: {
                        table: 'sys_script'
                        id: 'a3dba5fdc9c547b8bf45310e3e5e4969'
                    }
                    br_licence_postes: {
                        table: 'sys_script'
                        id: '7b9cca42646246ec9da524119ffea172'
                    }
                    br_materiel_disponibilite: {
                        table: 'sys_script'
                        id: '71dc12aaf4d84bc8846b4ee9dab78f58'
                    }
                    br_materiel_synchro: {
                        table: 'sys_script'
                        id: '1a6d6fc41d8241f6bc82a50896a80826'
                    }
                    cat_demande_materiel: {
                        table: 'sc_cat_item'
                        id: '1d9d821568684afca2d49abddb0c2782'
                    }
                    cs_materiel_attribue_a: {
                        table: 'sys_script_client'
                        id: '7e00333d67a243838e03567d43ce44e8'
                    }
                    dashboard_parc: {
                        table: 'par_dashboard'
                        id: 'd213f32cf0a1412595b3c36ebabc6861'
                    }
                    dashboard_parc_tab: {
                        table: 'par_dashboard_tab'
                        id: 'c4cd4693a6a44e3f98e2eecf70fcedfc'
                    }
                    demo_licence_1: {
                        table: 'x_parc_info_licence'
                        id: '88c8eb0ba3ff4aa2945618f2c7ccb0e7'
                    }
                    demo_licence_2: {
                        table: 'x_parc_info_licence'
                        id: 'fb34c1cdccf5477d895e98824afb75bf'
                    }
                    demo_licence_3: {
                        table: 'x_parc_info_licence'
                        id: 'ff682b5ad4014691bc620c4fac05d892'
                    }
                    demo_materiel_1: {
                        table: 'x_parc_info_materiel'
                        id: 'b6da6c9e0826486d84431e58281018e0'
                    }
                    demo_materiel_2: {
                        table: 'x_parc_info_materiel'
                        id: '156899ba844446db9ea1be4bd5f56919'
                    }
                    demo_materiel_3: {
                        table: 'x_parc_info_materiel'
                        id: 'd8a714f5f52f41a381f90565a2dbb03b'
                    }
                    demo_materiel_4: {
                        table: 'x_parc_info_materiel'
                        id: 'ed0a11e6e3c4430cacefc7c106e94390'
                    }
                    demo_materiel_5: {
                        table: 'x_parc_info_materiel'
                        id: 'ba8c95c947c04fb2be0bcda4c45619cf'
                    }
                    flow_approbation_manager: {
                        table: 'sys_hub_action_instance_v2'
                        id: '93c4b6493ee14d43846f6294762ee74e'
                    }
                    flow_cloture_ok: {
                        table: 'sys_hub_action_instance_v2'
                        id: '37a29348840f4288989a4d1a243c2e22'
                    }
                    flow_cloture_refus: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'ab916543e64d448da0d6fee7bdcd0dad'
                    }
                    flow_demande_materiel: {
                        table: 'sys_hub_flow'
                        id: '7385ea3c783a4180a76903ab6bafc740'
                    }
                    flow_demande_materiel_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'ddb63cd8829945f1b464a981d8f564ac'
                    }
                    flow_si_approuve: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'f767c1eab5d3410fb2ea30f6d8410be9'
                    }
                    flow_sinon_refuse: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '33566c0f295e4b4a90166c6ee4966c94'
                    }
                    flow_tache_preparation: {
                        table: 'sys_hub_action_instance_v2'
                        id: '1e977a9e335a49b29568c6cab0dba9b6'
                    }
                    flow_variables: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'e74df85b56414bf084260de61b21406e'
                    }
                    menu_parc: {
                        table: 'sys_app_application'
                        id: 'dd1d6b73e4424ca59ca7c870a2017e93'
                    }
                    module_attributions: {
                        table: 'sys_app_module'
                        id: 'c4a089a30f5846a6af124eb5f236bd18'
                    }
                    module_licences_all: {
                        table: 'sys_app_module'
                        id: '4aa00d17a541497488d84856433fb946'
                    }
                    module_materiel_all: {
                        table: 'sys_app_module'
                        id: 'c9af94566cc1425c98da7cb8ee534d2e'
                    }
                    module_materiel_new: {
                        table: 'sys_app_module'
                        id: '0356b05b5c0242b1889290bc03a20c98'
                    }
                    module_materiel_reparation: {
                        table: 'sys_app_module'
                        id: '38b2b7429a1541edbaac5a04ffcf431f'
                    }
                    module_materiel_stock: {
                        table: 'sys_app_module'
                        id: '5450df8ad84c4c8cab6106f35c7b0416'
                    }
                    module_sep_licences: {
                        table: 'sys_app_module'
                        id: '5e390840fd1046ff8c41437c8c02a9d4'
                    }
                    module_sep_materiel: {
                        table: 'sys_app_module'
                        id: 'f6404a615ce145a881299b772195ea3f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '7bc796cb3650454a99e58e43b2cea567'
                    }
                    'src_server_licence-rules_ts': {
                        table: 'sys_module'
                        id: '18057b1cfaf740358d4d03d159521c45'
                    }
                    'src_server_materiel-rules_ts': {
                        table: 'sys_module'
                        id: 'd69aa737cbee4eb59b91aa24b4fb5ecb'
                    }
                    test_lic_attrib_collegue: {
                        table: 'sys_atf_step'
                        id: '4304734ac55d4dfdb2fa288c75725032'
                    }
                    test_lic_attrib_ok: {
                        table: 'sys_atf_step'
                        id: 'afafda93012a40b5ba3ac212e19cbd29'
                    }
                    test_lic_attrib_pleine: {
                        table: 'sys_atf_step'
                        id: 'f66514014b8a45578492ebedaee2eed1'
                    }
                    test_lic_baisse: {
                        table: 'sys_atf_step'
                        id: '54c48f78650b462a843bdbb9fd4d4a5a'
                    }
                    test_lic_compteur: {
                        table: 'sys_atf_step'
                        id: '02cec63f9f0c4cb685dca77f2c019aca'
                    }
                    test_lic_doublon: {
                        table: 'sys_atf_step'
                        id: '0f35eae238d54052b4b8c1b488551840'
                    }
                    test_lic_final: {
                        table: 'sys_atf_step'
                        id: 'a672066f68fe4d2f8018c434436dda14'
                    }
                    test_lic_hausse: {
                        table: 'sys_atf_step'
                        id: '0f3185e3b7f24badbc6b1be70f9faf46'
                    }
                    test_lic_insert: {
                        table: 'sys_atf_step'
                        id: '7e6822bde5c84c9e806b6eafc83bdc65'
                    }
                    test_lic_user1: {
                        table: 'sys_atf_step'
                        id: '7fc5783f1b96495eb942074d5c3a1c21'
                    }
                    test_lic_user2: {
                        table: 'sys_atf_step'
                        id: '70a3f4e7d41249d09f2a38cb761911a5'
                    }
                    test_licence_postes: {
                        table: 'sys_atf_test'
                        id: '58109f14b7f04dd5ab642f3a38ce6d46'
                    }
                    test_materiel_reparation: {
                        table: 'sys_atf_test'
                        id: 'bdb2c3ba5084445baabf51c8c2ff9bd9'
                    }
                    test_materiel_synchro: {
                        table: 'sys_atf_test'
                        id: '072a955355ff4983af2043d84bfbb8a9'
                    }
                    test_rep_insert: {
                        table: 'sys_atf_step'
                        id: '773d75a054024138847d0b1e76c97dfc'
                    }
                    test_rep_insert_refuse: {
                        table: 'sys_atf_step'
                        id: '91d0459658064c9f85dd12205988fbc6'
                    }
                    test_rep_update: {
                        table: 'sys_atf_step'
                        id: 'a8e35821b2a348efb7e8fc9bc2245ece'
                    }
                    test_rep_user: {
                        table: 'sys_atf_step'
                        id: '17aff0fa850544f1946e1de4061b68b1'
                    }
                    test_rep_validation: {
                        table: 'sys_atf_step'
                        id: '80276a90d6d14ef7b6f6825feff66068'
                    }
                    test_sync_attribuer: {
                        table: 'sys_atf_step'
                        id: 'c5a04f03973a4c50a6facb6135139d0e'
                    }
                    test_sync_desattribuer: {
                        table: 'sys_atf_step'
                        id: '1adc7a5fec1d4f58bc1d1331bbd9b66f'
                    }
                    test_sync_insert: {
                        table: 'sys_atf_step'
                        id: '261587e0e7664a4ba5bbd634faa54a20'
                    }
                    test_sync_insert_attribue: {
                        table: 'sys_atf_step'
                        id: 'e00204d60aa94669a04d2088054c7604'
                    }
                    test_sync_user: {
                        table: 'sys_atf_step'
                        id: 'd5b3e5f2c7ba40739bf654436f2a1691'
                    }
                    test_sync_verif_attribue: {
                        table: 'sys_atf_step'
                        id: '3e5ee29a82f14b42810022d6fe6420d1'
                    }
                    test_sync_verif_insert: {
                        table: 'sys_atf_step'
                        id: 'c8d11e0104bd4ab296c47c8e0daf411a'
                    }
                    test_sync_verif_stock: {
                        table: 'sys_atf_step'
                        id: '1a4fa1f3e480430884e636a6379087f4'
                    }
                    widget_attribue: {
                        table: 'par_dashboard_widget'
                        id: '083f53f3b7434f738ae97a5653d8c223'
                    }
                    widget_en_stock: {
                        table: 'par_dashboard_widget'
                        id: '9e35c909c1584a60853767060e9e4f11'
                    }
                    widget_par_statut: {
                        table: 'par_dashboard_widget'
                        id: 'e2ddfcabdf0f40e0a2087824af8302d1'
                    }
                    widget_par_type: {
                        table: 'par_dashboard_widget'
                        id: 'e658844ec7d142c5a672cd76ed153592'
                    }
                    widget_reparation: {
                        table: 'par_dashboard_widget'
                        id: 'fde1a49643e14f3e8c596b50697aef4c'
                    }
                }
                composite: [
                    {
                        table: 'sys_element_mapping'
                        id: '00c0f9efb0c348309b6a3f5dfeef43ad'
                        key: {
                            id: 'e00204d60aa94669a04d2088054c7604'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '021a57a13db846eaa8b60f8db4a4505f'
                        key: {
                            document_key: '1a4fa1f3e480430884e636a6379087f4'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '021fe62f312a41be993986de6ff7cbb8'
                        key: {
                            document_key: '02cec63f9f0c4cb685dca77f2c019aca'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0289922ab80d472799f223dee309d5b4'
                        key: {
                            document_key: '773d75a054024138847d0b1e76c97dfc'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '02fa5bf70531402fbc1be76a500a4b72'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'warranty_end'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04d915df4af9445994fb8cc813ff791c'
                        key: {
                            document_key: '70a3f4e7d41249d09f2a38cb761911a5'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '055f821269584e54ab99411899c80830'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0683a2446f814885b91dd65d5d815e73'
                        key: {
                            document_key: '0f35eae238d54052b4b8c1b488551840'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0757e444e9a94c9e9a4e8c2c61c356de'
                        key: {
                            sys_security_acl: 'd54b4a860fc3493ebe5508991630b567'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0875eb9d8f214e36b84331011d59afe8'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '08b08d72ca3640ffb67b06a864029845'
                        key: {
                            sys_security_acl: 'c0cb59eaa3204a198ffee96b1c5b2ea0'
                            sys_user_role: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b7a560f91034fd08a58694a6d471527'
                        key: {
                            document_key: '7fc5783f1b96495eb942074d5c3a1c21'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b7efc3c20b4467a9fda06c4806074c9'
                        key: {
                            document_key: '02cec63f9f0c4cb685dca77f2c019aca'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0bff79d1d1534079afa3239cb4079e87'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0ca8d3a0dc1141229333d464e87531d3'
                        key: {
                            document_key: 'a672066f68fe4d2f8018c434436dda14'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0d71feb6cc6c4f78862f99f01aebdee2'
                        key: {
                            document_key: 'c5a04f03973a4c50a6facb6135139d0e'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0e53488f93894cd0abf36d1d870322ee'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0e81cf7a3dcb492e9a085d160ec1a24b'
                        key: {
                            document_key: 'c8d11e0104bd4ab296c47c8e0daf411a'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '10c71143f09845a8a9319c599abad84f'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'used_seats'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '10dd8248dae84760ae5c6a0e56a18690'
                        key: {
                            name: 'x_parc_info_materiel'
                            caption: 'Matériel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1193d66e79c54aec8fb282782df4e11d'
                        key: {
                            document_key: 'd5b3e5f2c7ba40739bf654436f2a1691'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13013fd4d28b46fdb60da433e9332191'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '131cbc21f0b24cd88926cfd7d9ec2857'
                        key: {
                            document_key: 'e00204d60aa94669a04d2088054c7604'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '136345a1642a48f9949f145f8d1e7c49'
                        key: {
                            sys_security_acl: '566979c0437249c28df7a8e6bbf557ac'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '143034bd3eb24e48be89520739caa202'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'notes'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '145037af4ea944c6bbb03585d562cc08'
                        key: {
                            document_key: '1adc7a5fec1d4f58bc1d1331bbd9b66f'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '15dd97fff2c84f5bbba6fed496d35f83'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'total_seats'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '161fc96d7495479f8379f2400c814867'
                        key: {
                            document_key: '80276a90d6d14ef7b6f6825feff66068'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '17469f478bc243f4bb5f37b99ae09b4f'
                        key: {
                            document_key: 'a672066f68fe4d2f8018c434436dda14'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1772a9f13a8e4894a3262aa8c87039e2'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '17b6a907a6b747c8aa56644dad0eb080'
                        key: {
                            document_key: '7e6822bde5c84c9e806b6eafc83bdc65'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '191b36264b234bce949b74954ddca84a'
                        key: {
                            document_key: 'f66514014b8a45578492ebedaee2eed1'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                        key: {
                            name: 'x_parc_info_licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '199cba41cd1141c89e15b8e9cfe85795'
                        key: {
                            document_key: '0f3185e3b7f24badbc6b1be70f9faf46'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ce3e8062482451faa0065a2d3b996c3'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1d1e698a7faf4e1bb4408a63882fca87'
                        key: {
                            document_key: 'd5b3e5f2c7ba40739bf654436f2a1691'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1efb88f0e343436eb45d0e782ccce63a'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'expiration_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1f7cecfc33de465394a11eb94d6b252c'
                        key: {
                            document_key: '0f3185e3b7f24badbc6b1be70f9faf46'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1fc93ee030714786a41165aaff0e7e0f'
                        key: {
                            sys_ui_form: {
                                id: '8d4963a231604777b0cff487403b4a9b'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '20d79c101fee4d9982ea1f8c01c5a661'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '21da463e8f694aa581ce5393bd3dd3fd'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22ee09127ace41a88e8513a76b3f8ee1'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '2396dd9961cf4df4882e2bc5afda8962'
                        key: {
                            dashboard: 'd213f32cf0a1412595b3c36ebabc6861'
                            dashboard_tab: 'c4cd4693a6a44e3f98e2eecf70fcedfc'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2503269676344064880fdc7784692011'
                        key: {
                            document_key: '1a4fa1f3e480430884e636a6379087f4'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '25bceef432b44c28b29028b7102842e8'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'total_seats'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '29105accdb8844e9bb3b688408d6e668'
                        key: {
                            id: 'afafda93012a40b5ba3ac212e19cbd29'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '291dce1f0a174eac928e7f5755b9dff5'
                        key: {
                            sys_ui_section: {
                                id: 'bb08c818664846d398c1689e30ff19df'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    caption: 'Attribution de licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_on'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '29544d4b19384c8498ea42221f5acf3b'
                        key: {
                            document_key: '261587e0e7664a4ba5bbd634faa54a20'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '29b33e39170f448d9b854aea55c85d21'
                        key: {
                            sys_ui_section: {
                                id: 'bb08c818664846d398c1689e30ff19df'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    caption: 'Attribution de licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'licence'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2a1aa14ba4264b209840c731c92b2fa2'
                        key: {
                            list_id: {
                                id: 'b9c44f2b6ffc467f8a3afd3d24b363e7'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'licence'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2a4e5953859348eea32c315e54181df7'
                        key: {
                            document_key: '7fc5783f1b96495eb942074d5c3a1c21'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2acd058b0d4e4badbc0019510bb59e8f'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'purchase_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '2b050ef9eacf4b29a2cb8433ea6c04a0'
                        key: {
                            name: 'x_parc_info_licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2b81eef3f87d419abdb4d64212a50b28'
                        key: {
                            sys_security_acl: 'd207731f48aa4fec9bec7dc2cdb7367a'
                            sys_user_role: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2bab1837cad04ca1a1d0ca77a55dbead'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2e9ec948e9b043c4a97eb8519aa55914'
                        key: {
                            document_key: '02cec63f9f0c4cb685dca77f2c019aca'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2f158179a98e4c07bb31a2a25d441291'
                        key: {
                            document_key: '773d75a054024138847d0b1e76c97dfc'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2f5507768dc443a4bbc70cf6df40c78c'
                        key: {
                            document_key: '773d75a054024138847d0b1e76c97dfc'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '30461496440d477f9858236cd731cdb4'
                        key: {
                            id: '1a4fa1f3e480430884e636a6379087f4'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3153ad1a08ab4a31b264b7d7890016f1'
                        key: {
                            document_key: '1a4fa1f3e480430884e636a6379087f4'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '31d19031d7d6473abb39a232910deef7'
                        key: {
                            dashboard: 'd213f32cf0a1412595b3c36ebabc6861'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '32eecd7600e64638a3a14114ea8f126f'
                        key: {
                            sys_security_acl: '77536199a00c4583ad07b5fa1c00dafb'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '339b1a105b2140168be1f32141aa84a6'
                        key: {
                            document_key: 'c8d11e0104bd4ab296c47c8e0daf411a'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '344c6006ee924fffb783378ebde90c5e'
                        key: {
                            document_key: '7fc5783f1b96495eb942074d5c3a1c21'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '378290c01f4a423d879d4368109ffe34'
                        key: {
                            id: 'a672066f68fe4d2f8018c434436dda14'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '37864772df5940319dda399f2992ac75'
                        key: {
                            document_key: '261587e0e7664a4ba5bbd634faa54a20'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3ab2ecdcd4a34265a12b43978d4339c8'
                        key: {
                            document_key: 'a8e35821b2a348efb7e8fc9bc2245ece'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3b110fb3086548ac92623fbf151c4894'
                        key: {
                            document_key: 'a672066f68fe4d2f8018c434436dda14'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '3c554c6c90294667a03419c1449ea189'
                        key: {
                            sys_ui_form: {
                                id: '2b050ef9eacf4b29a2cb8433ea6c04a0'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'bfc74d0e1a094f44a9311f0f6a038bfe'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Utilisateurs de la licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3ec2b7ac898640c2a864dd61f92ace71'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'in_stock'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '3fbc86377b9d42098e151a43c88be23b'
                        key: {
                            id: '1adc7a5fec1d4f58bc1d1331bbd9b66f'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3ff105a9ee7d4b38bb858461bf686c72'
                        key: {
                            document_key: '7e6822bde5c84c9e806b6eafc83bdc65'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '4084430051244dc19dd998a6a1bcd37b'
                        key: {
                            question: {
                                id: '6a7d1f50a149491ab28612887016ec72'
                                key: {
                                    cat_item: '1d9d821568684afca2d49abddb0c2782'
                                    variable_set: 'NULL'
                                    name: 'type_materiel'
                                }
                            }
                            value: 'desktop'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '408d65b01a3f497eaf6725d789a7becd'
                        key: {
                            document_key: '17aff0fa850544f1946e1de4061b68b1'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '409f1a261fb24aaabdc28f72837d9195'
                        key: {
                            document_key: '80276a90d6d14ef7b6f6825feff66068'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '41827ecdb86940c6b2caaf6d657e4850'
                        key: {
                            question: {
                                id: '6a7d1f50a149491ab28612887016ec72'
                                key: {
                                    cat_item: '1d9d821568684afca2d49abddb0c2782'
                                    variable_set: 'NULL'
                                    name: 'type_materiel'
                                }
                            }
                            value: 'monitor'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '419fef8f8f9c40c98a71f96c6f7b20dc'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'total_seats'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '41ce6fd937db4605a4f783ad9bb08db7'
                        key: {
                            name: 'x_parc_info_materiel'
                            caption: 'Achat et garantie'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '42304ff15b9447b28147e55cf9ab9131'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expiration_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '42e816db05764bd4bbf0688759f8e7d1'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'purchase_date'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '43a64f64db0349829a629f2525b5d39b'
                        key: {
                            document_key: 'c5a04f03973a4c50a6facb6135139d0e'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4457450730dd44cc9d75091eba0c76b2'
                        key: {
                            document_key: '4304734ac55d4dfdb2fa288c75725032'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '44777891da564d389c05ef3a351c87f5'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'used_seats'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '47af1c7a2eef4ebd97f07ec92b82650f'
                        key: {
                            document_key: '70a3f4e7d41249d09f2a38cb761911a5'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '482da04c586c48098ad2d9965506c78a'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '486b40c503d0488da0d429ce1cf6a756'
                        key: {
                            name: 'x_parc_info_materiel'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4884756ae86b434287d976769cc321b5'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '495db9d49ec5443b963b3be2dbe29dd7'
                        key: {
                            sys_security_acl: 'b28930d23b7a4236b7cbbb9d8870bb22'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '498d1e03e812499ca6bd0ea873bf4b5d'
                        key: {
                            document_key: '4304734ac55d4dfdb2fa288c75725032'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '49ecaf08271b43cf919cafa298288de9'
                        key: {
                            id: '02cec63f9f0c4cb685dca77f2c019aca'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b66277f1a0c400db1fbb2bea7b8864b'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'vendor'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4b6edbf7168a4ff5acde0dfa3f4529dd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'retired'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '4c33a40ecd014c16aad5c102b8155a67'
                        key: {
                            sys_ui_form: {
                                id: '2b050ef9eacf4b29a2cb8433ea6c04a0'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '4ded05738e17453bad7e567b244b3768'
                        key: {
                            role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                            contains: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4f12509e102d441fb99b13d0150d4fba'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'vendor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: '50116325860b4f4689604c19d46ae418'
                        key: {
                            sc_cat_item: '1d9d821568684afca2d49abddb0c2782'
                            sc_category: 'd258b953c611227a0146101fb1be7c31'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '52978b7c933141cdbb539860fdd502a9'
                        key: {
                            document_key: '3e5ee29a82f14b42810022d6fe6420d1'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '53d162999e364cbc83c4094d1208201f'
                        key: {
                            document_key: '7fc5783f1b96495eb942074d5c3a1c21'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '53e59bf35dde4c67a6970b5480217688'
                        key: {
                            document_key: '1adc7a5fec1d4f58bc1d1331bbd9b66f'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '558c9b0f6eee4066868c391daef32708'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '57a079f447614b779d3e6a26bd20cf96'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'vendor'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '588ca33845f044498bd386a138fe30b4'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'assigned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '598e7ceeb1ec4e9c99847d1ec676e0cf'
                        key: {
                            id: '91d0459658064c9f85dd12205988fbc6'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '59a3173c20d84450a27307e9a5335379'
                        key: {
                            cat_item: '1d9d821568684afca2d49abddb0c2782'
                            variable_set: 'NULL'
                            name: 'date_souhaitee'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5a09c1bb74fb40e684c75ceb66309325'
                        key: {
                            document_key: '91d0459658064c9f85dd12205988fbc6'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c3c659e863a4015a18ac49bec3811fc'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_on'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5c6abbd8724946968883f83405b990cf'
                        key: {
                            document_key: 'afafda93012a40b5ba3ac212e19cbd29'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5c8c653afd1f4557b46077e5da9d472b'
                        key: {
                            name: 'x_parc_info.manager'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '60b97e1ebba7426b8f05cea039212fcb'
                        key: {
                            document_key: '54c48f78650b462a843bdbb9fd4d4a5a'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '620d4dc484db4fe089b6196684495eaf'
                        key: {
                            dashboard: 'd213f32cf0a1412595b3c36ebabc6861'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '62a099fa2b244aeb8cd96bcbe0dc9707'
                        key: {
                            name: 'x_parc_info_attribution'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '653aa4ed922f403db9191f9943d079bc'
                        key: {
                            ui_policy: {
                                id: 'f2b8a3f8b9b940e4ad48a7e5711ac129'
                                key: {
                                    table: 'x_parc_info_materiel'
                                    short_description: 'Parc - Matériel retiré en lecture seule'
                                }
                            }
                            field: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '65ecf15795fa4db1bf3c617434578d6a'
                        key: {
                            sys_ui_form: {
                                id: '8d4963a231604777b0cff487403b4a9b'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '661cebfedda549a0a323bece16ec7fb4'
                        key: {
                            id: '3e5ee29a82f14b42810022d6fe6420d1'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '661d1b8e4f444fb18a24e9ebabc636df'
                        key: {
                            id: '0f3185e3b7f24badbc6b1be70f9faf46'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '673337efc3884629a1ece35e2d606550'
                        key: {
                            document_key: 'c5a04f03973a4c50a6facb6135139d0e'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6793188e4f4643ef94a1660694a53c0b'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '682770dc97cd40fbbd79ded36e59c4bd'
                        key: {
                            document_key: 'afafda93012a40b5ba3ac212e19cbd29'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '686cc53e43b7415ebdd8eccb073840ce'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6966b6a02c9e4a17bb8059869bb67fb6'
                        key: {
                            document_key: 'a672066f68fe4d2f8018c434436dda14'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69ab475b7e3e43a89c4610ee995924dc'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '6a7d1f50a149491ab28612887016ec72'
                        key: {
                            cat_item: '1d9d821568684afca2d49abddb0c2782'
                            variable_set: 'NULL'
                            name: 'type_materiel'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '6aa8aea66df94356ac195e379c4109d5'
                        key: {
                            category: 'x_parc_info_materiel'
                            prefix: 'MAT'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6abe25ddf4634cd883294275b08f12bf'
                        key: {
                            document_key: 'd5b3e5f2c7ba40739bf654436f2a1691'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '6c79b2ad140c4b64901df656dd1789ca'
                        key: {
                            ui_policy: {
                                id: 'de726218ec0b46789c71e8c7805643ff'
                                key: {
                                    table: 'x_parc_info_materiel'
                                    short_description: 'Parc - Utilisateur obligatoire si le matériel est attribué'
                                }
                            }
                            field: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6cecdda46ef04db4844ee3c780c1b672'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d2c8820aa104d81bbd2fe2e803025b9'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6dadcd2d4f0145b98484f75cc3255624'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_on'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6e818972a2554365bf213859a5b92025'
                        key: {
                            document_key: '91d0459658064c9f85dd12205988fbc6'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6ee523e247b1429099dafa6b1a911547'
                        key: {
                            document_key: '02cec63f9f0c4cb685dca77f2c019aca'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6fac174ce28b41efbc292fe7e0bd1c71'
                        key: {
                            name: 'x_parc_info_attribution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '70997064d351432ab9547f708c7bc94a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'purchase_date'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '712bf6aefce14f42bb53b38db04e3246'
                        key: {
                            document_key: '17aff0fa850544f1946e1de4061b68b1'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7176f50311ac49f9abde16510d3c1ab0'
                        key: {
                            document_key: '1adc7a5fec1d4f58bc1d1331bbd9b66f'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '71c0852d9fe442d688c6d836bb6315a8'
                        key: {
                            document_key: 'd5b3e5f2c7ba40739bf654436f2a1691'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '732825e0c9a043ecb20e5c14e0288c58'
                        key: {
                            id: 'a8e35821b2a348efb7e8fc9bc2245ece'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '734257d3db174a1eb09710b6dcedde29'
                        key: {
                            name: 'x_parc_info_licence'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '73a2ed57b1eb42d1a683f3d40f2433f7'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '74a09201d19f4fb69374a668e2e9380d'
                        key: {
                            document_key: '0f3185e3b7f24badbc6b1be70f9faf46'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '761c911f862b442d99d5b9eb0a70097b'
                        key: {
                            document_key: 'a8e35821b2a348efb7e8fc9bc2245ece'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7679d0e4a4a040e4bac32115bda6c2fb'
                        key: {
                            id: 'a8e35821b2a348efb7e8fc9bc2245ece'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '768b8c645cc249159d28b38ef80da99a'
                        key: {
                            document_key: '54c48f78650b462a843bdbb9fd4d4a5a'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77f40ba182f843329dd80cc85fdd24ee'
                        key: {
                            document_key: '3e5ee29a82f14b42810022d6fe6420d1'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '782fd834996442bfa1ecfdc38c3ac3d6'
                        key: {
                            id: '80276a90d6d14ef7b6f6825feff66068'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7aafcf2c541e4ca98e2bbace85e6e95b'
                        key: {
                            document_key: 'd5b3e5f2c7ba40739bf654436f2a1691'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7ad9e0135f5c49479ccd65bb3ec2127b'
                        key: {
                            document_key: '70a3f4e7d41249d09f2a38cb761911a5'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7b9eff70de7f4f22a8517d05fbe44b0e'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'used_seats'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ced5baba341427f9f61b36195ea17a1'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '807a4bd097c341e6970c80173c04570a'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '808561fad5e94a04a0bae1ad7b26b30f'
                        key: {
                            document_key: '02cec63f9f0c4cb685dca77f2c019aca'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '821b2a27935945ba923b3ddbac5393d4'
                        key: {
                            document_key: 'a8e35821b2a348efb7e8fc9bc2245ece'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8279a2580ab6428ebf7b226f1e41881e'
                        key: {
                            document_key: 'd5b3e5f2c7ba40739bf654436f2a1691'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '82e1894d6d79406d9e534916b66a2541'
                        key: {
                            document_key: 'e00204d60aa94669a04d2088054c7604'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '834ff1cca20b47248d2386768d43e208'
                        key: {
                            document_key: '17aff0fa850544f1946e1de4061b68b1'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8877ced4f6e6434eb106ae33dd458b4e'
                        key: {
                            sys_security_acl: '66cd28706e54492a9e35842280dcdd9f'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a0855fda8534b24a3657ba80cd36eda'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8a0e913cbaa74ed6b35f7c415da3542d'
                        key: {
                            document_key: 'e00204d60aa94669a04d2088054c7604'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8a44ae9c92984b2dae9fc4e91a9eb654'
                        key: {
                            document_key: 'a8e35821b2a348efb7e8fc9bc2245ece'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8cc0e5b536ba4dd1b32cc898a3443c06'
                        key: {
                            id: 'f66514014b8a45578492ebedaee2eed1'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8d3cd6af3cb449458882edb209f1b232'
                        key: {
                            document_key: '70a3f4e7d41249d09f2a38cb761911a5'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '8d4963a231604777b0cff487403b4a9b'
                        key: {
                            name: 'x_parc_info_materiel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d4b24c2f0a24e9498954c86ce20a958'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'total_seats'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8e1c9fce9eff4adb9feb304adfea157e'
                        key: {
                            document_key: 'f66514014b8a45578492ebedaee2eed1'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '8f608973e09e4a55bb52f3a7f92bf241'
                        key: {
                            cat_item: '1d9d821568684afca2d49abddb0c2782'
                            variable_set: 'NULL'
                            name: 'justification'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8f9d13c53e0a49aa95c3f78cf2752ee0'
                        key: {
                            document_key: 'a8e35821b2a348efb7e8fc9bc2245ece'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '90d215ead1e14271a05fd3a92e00f6c1'
                        key: {
                            name: 'x_parc_info_licence'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '925dcdf8320b425d92cb8e88189cf22a'
                        key: {
                            document_key: 'a672066f68fe4d2f8018c434436dda14'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '93a4385176b74e7588c1c5f4d1a1f445'
                        key: {
                            document_key: 'c5a04f03973a4c50a6facb6135139d0e'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '95d59d580e2840dc83dac03d22dcf9b5'
                        key: {
                            document_key: '17aff0fa850544f1946e1de4061b68b1'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '96ea40ab5a3040778871f484aec82084'
                        key: {
                            document_key: '70a3f4e7d41249d09f2a38cb761911a5'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '984b55f40b3245238b05d1d252f9696f'
                        key: {
                            document_key: '3e5ee29a82f14b42810022d6fe6420d1'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '99733658a0ec42c9ad1b9db1bbc03332'
                        key: {
                            document_key: '7fc5783f1b96495eb942074d5c3a1c21'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9aeda634fb72464ba9145971e600934f'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9b09c085a413430ab233e54b4e950673'
                        key: {
                            list_id: {
                                id: 'b9c44f2b6ffc467f8a3afd3d24b363e7'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '9c06e6c3c7344bd391eedd5f26367a5f'
                        key: {
                            dashboard: 'd213f32cf0a1412595b3c36ebabc6861'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c4c730fa22b4434b86bac5e59692c53'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9d389ca1aa514f89b333756053341045'
                        key: {
                            document_key: '80276a90d6d14ef7b6f6825feff66068'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ed20248eb3a44968f181f05707c2da9'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'serial_number'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '9f065108a9334b4b8d2c46683fae5989'
                        key: {
                            id: '54c48f78650b462a843bdbb9fd4d4a5a'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3bfbbc3b6934609a1d527eac1795713'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'warranty_end'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a7ed0b35f425496b87b9d934997eaa43'
                        key: {
                            document_key: '54c48f78650b462a843bdbb9fd4d4a5a'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a840efa4bb7749858a47dde9914cd58e'
                        key: {
                            document_key: '1adc7a5fec1d4f58bc1d1331bbd9b66f'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a8a77005491646dea8824553b2a66cbe'
                        key: {
                            document_key: 'c5a04f03973a4c50a6facb6135139d0e'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aa8deec966db4ed8953a4a02fe36766c'
                        key: {
                            document_key: '7e6822bde5c84c9e806b6eafc83bdc65'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aaa373baefda4e29bd3b50597f4e615a'
                        key: {
                            document_key: '54c48f78650b462a843bdbb9fd4d4a5a'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ac10b02f792047ad86664dd2f666e3c0'
                        key: {
                            document_key: '3e5ee29a82f14b42810022d6fe6420d1'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac5dc336f281498bbd35df64b2e8e13a'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'used_seats'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac5ddc14097c499e85fd0bc1843a2bfd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ac8b45a6a4034cd3875beec77bea9028'
                        key: {
                            document_key: '4304734ac55d4dfdb2fa288c75725032'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'acab7e9fcb7242ba8dcc623568e7d0b5'
                        key: {
                            document_key: '261587e0e7664a4ba5bbd634faa54a20'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'aed4eb9a68544bd284e282c1a4611043'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'vendor'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'aee2609b223b4adc86c2e7822f5f8cc2'
                        key: {
                            sys_ui_form: {
                                id: '62a099fa2b244aeb8cd96bcbe0dc9707'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'bb08c818664846d398c1689e30ff19df'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    caption: 'Attribution de licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'af077da034a946dbb48859a9e7b95bf2'
                        key: {
                            document_key: '0f35eae238d54052b4b8c1b488551840'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b08996172ba94919a74f347c9a8ec710'
                        key: {
                            document_key: '1adc7a5fec1d4f58bc1d1331bbd9b66f'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b0d14d79e93d4aefaab504d4cb0311c6'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b226a849c7dc4270919e947c6be9f2f0'
                        key: {
                            id: '0f35eae238d54052b4b8c1b488551840'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b2779f35eede4ee0be5628a0e26e5922'
                        key: {
                            document_key: 'd5b3e5f2c7ba40739bf654436f2a1691'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b2a5b17f605f47b2bd9dd9c26d761a6f'
                        key: {
                            ui_policy: {
                                id: 'f2b8a3f8b9b940e4ad48a7e5711ac129'
                                key: {
                                    table: 'x_parc_info_materiel'
                                    short_description: 'Parc - Matériel retiré en lecture seule'
                                }
                            }
                            field: 'serial_number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b4bfe95b197f433bb99d30b49f690a66'
                        key: {
                            document_key: '7fc5783f1b96495eb942074d5c3a1c21'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'b6226105c459498ca4d46e73ddf51ac7'
                        key: {
                            name: 'x_parc_info_materiel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b63195cda8284d1eac0219afbc8c63b3'
                        key: {
                            document_key: '3e5ee29a82f14b42810022d6fe6420d1'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b776a559a7fb4403818b9567a8768cec'
                        key: {
                            document_key: '91d0459658064c9f85dd12205988fbc6'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'b9c44f2b6ffc467f8a3afd3d24b363e7'
                        key: {
                            name: 'x_parc_info_attribution'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'bb08c818664846d398c1689e30ff19df'
                        key: {
                            name: 'x_parc_info_attribution'
                            caption: 'Attribution de licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: 'bb6a49d7f1b9431bb73033f43f0fe6e1'
                        key: {
                            sc_cat_item: '1d9d821568684afca2d49abddb0c2782'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bbcd0f06bc68448d9a576bcd19946167'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'warranty_end'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bc7f1012f76d4d3f92bcfe67fb577511'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'warranty_end'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bcf1b67f5da746e48c264c6ab031a194'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be40221c062a4e08853c6c4040c0f07a'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'licence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'beee3acd6d564cb2a36a73198b1a819e'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bf7695d940d2488d9f856ce5fb3500cd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'desktop'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'bfc74d0e1a094f44a9311f0f6a038bfe'
                        key: {
                            name: 'x_parc_info_licence'
                            caption: 'Utilisateurs de la licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bfd710f26a1f453180e8dca43b82e797'
                        key: {
                            document_key: '17aff0fa850544f1946e1de4061b68b1'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c015afe128c34af4be7eea56fd3ac56f'
                        key: {
                            document_key: '54c48f78650b462a843bdbb9fd4d4a5a'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c10be3647757493fb2224d6e6e8a2744'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c19a762bc48944999934a03ddf021447'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'serial_number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c203a77097c4438e9dccf1d081615c8e'
                        key: {
                            document_key: '0f3185e3b7f24badbc6b1be70f9faf46'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c2149ec4078f431ba53af82425e5fcbd'
                        key: {
                            document_key: 'c8d11e0104bd4ab296c47c8e0daf411a'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c33f35633af84e339615a96e7a7bc481'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c52dc1b4794a44708416dfc8c601e0cf'
                        key: {
                            document_key: 'c8d11e0104bd4ab296c47c8e0daf411a'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c7354382a8e64c0b82144462e6c8ab93'
                        key: {
                            document_key: '91d0459658064c9f85dd12205988fbc6'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c76df74d8a464c0fa56737dadb2b5098'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_on'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'caff610f85df48d2aa9760cf72f38a5a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cd54e41a9c0d4c96820abfb81eaf7aee'
                        key: {
                            list_id: {
                                id: 'b9c44f2b6ffc467f8a3afd3d24b363e7'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_on'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'cd58f1376d9746b9bf77792ae84511b3'
                        key: {
                            id: 'c5a04f03973a4c50a6facb6135139d0e'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cd73ccf121b94fedb2d716ea7184f8b5'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cdaef012e35048699a73437725e598bd'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'cdbe27643a744328befe525d40dfb6f2'
                        key: {
                            name: 'x_parc_info.user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ce8aad780fb14ac897b7ffeca961ec0a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'serial_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ceb45f975e914b4aa6c1be4389cfcf6b'
                        key: {
                            document_key: '0f3185e3b7f24badbc6b1be70f9faf46'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cfae40f932254908b0c13f59b807100d'
                        key: {
                            sys_security_acl: '3619d242d33c4ddfb7bb309bede24578'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cfeabb69d710488da1401e91dc1d51bd'
                        key: {
                            document_key: '80276a90d6d14ef7b6f6825feff66068'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cfee7490653a4a1b91fe9f6cb2d8cdff'
                        key: {
                            sys_security_acl: '9a8572918f7b4f3fa670a2d7d18926a8'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd01eb93b280f403492977f6fcad6662b'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd05513e147b248fa9764d30a34b75a6b'
                        key: {
                            document_key: 'e00204d60aa94669a04d2088054c7604'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd121bb0f17714a518a19d44625a9b016'
                        key: {
                            document_key: '70a3f4e7d41249d09f2a38cb761911a5'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd16bd43fa23d4dbea085957026540e62'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1d18bd3b1ac46538434654e4eea7b13'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd5c0b06df61f4cfcbe38fa90aa913dcb'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd5e9bd52596641818b0aa934b3ee2202'
                        key: {
                            document_key: '1a4fa1f3e480430884e636a6379087f4'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'd74886f1069d48498d18e5621e8978cd'
                        key: {
                            question: {
                                id: '6a7d1f50a149491ab28612887016ec72'
                                key: {
                                    cat_item: '1d9d821568684afca2d49abddb0c2782'
                                    variable_set: 'NULL'
                                    name: 'type_materiel'
                                }
                            }
                            value: 'laptop'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd87c48351e29441fabc519b42dcbe20b'
                        key: {
                            name: 'x_parc_info_materiel'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd8f74c10c03c4a268f91b88953363df6'
                        key: {
                            document_key: 'c8d11e0104bd4ab296c47c8e0daf411a'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd9edf76e114648329a2c076d0443a25d'
                        key: {
                            sys_ui_section: {
                                id: 'bfc74d0e1a094f44a9311f0f6a038bfe'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Utilisateurs de la licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '12M.x_parc_info_licence.x_parc_info_attribution.licence'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db30678a93794f1694148309397290c3'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc11b4ff4da249d6810ccdcd7b759c3b'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dd14d5381113449eac217f97089274ea'
                        key: {
                            document_key: '7e6822bde5c84c9e806b6eafc83bdc65'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'de53554d6a354178b60a633620ab0e3d'
                        key: {
                            document_key: 'f66514014b8a45578492ebedaee2eed1'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'de726218ec0b46789c71e8c7805643ff'
                        key: {
                            table: 'x_parc_info_materiel'
                            short_description: 'Parc - Utilisateur obligatoire si le matériel est attribué'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dec203b169df4e7c9186925941c37b12'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dec5c58ec85142289833f3d2cdb552a6'
                        key: {
                            document_key: '0f35eae238d54052b4b8c1b488551840'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dfbf5f14778c4e04918b6b2b70531883'
                        key: {
                            document_key: '4304734ac55d4dfdb2fa288c75725032'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'e11f40c80551472fa3446443a5d09cd6'
                        key: {
                            ui_policy: {
                                id: 'f2b8a3f8b9b940e4ad48a7e5711ac129'
                                key: {
                                    table: 'x_parc_info_materiel'
                                    short_description: 'Parc - Matériel retiré en lecture seule'
                                }
                            }
                            field: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1317cd7a0324a28ad710dd072a630da'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'monitor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e46efdd9b6104926be05b5864d139214'
                        key: {
                            id: '4304734ac55d4dfdb2fa288c75725032'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5445abdb2b14b18b65740dd36e94bac'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'licence'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e61786074c2b4a828c2adad4f0088821'
                        key: {
                            name: 'x_parc_info_attribution'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e6362910438e49c8be72bd5400a969d4'
                        key: {
                            document_key: '1a4fa1f3e480430884e636a6379087f4'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e84bbf118b184f2bb756c24fa54978bd'
                        key: {
                            document_key: '7fc5783f1b96495eb942074d5c3a1c21'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e89fcebb95d446e7b82282fc6ed7bb11'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e95096432111434d8f94b1569197395a'
                        key: {
                            document_key: '17aff0fa850544f1946e1de4061b68b1'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ea36a03033c6415ab3f77ff1a2048939'
                        key: {
                            document_key: '261587e0e7664a4ba5bbd634faa54a20'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'eb9292ea3b914134a8fa23b9fa87b2ca'
                        key: {
                            document_key: '0f35eae238d54052b4b8c1b488551840'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ebaaf65974e04fd3b092a0ffc121102f'
                        key: {
                            id: 'c8d11e0104bd4ab296c47c8e0daf411a'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ed19f5c3ab25496bbbfd21aa1b15a4ca'
                        key: {
                            document_key: '773d75a054024138847d0b1e76c97dfc'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'edc0d504ce35454faaa9cedb28c4f73e'
                        key: {
                            sys_security_acl: '752f1785976b49a8a33fbdcd93e90e59'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'edfe1c7ae03e49f498f5fbf166f5e6f8'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'expiration_date'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee6730dc37a14ce58e8ecfe8e35dca5c'
                        key: {
                            document_key: 'afafda93012a40b5ba3ac212e19cbd29'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ee6abeb3eaae4c14914b22f6291dd64c'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'expiration_date'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ef04bfe19e3b433696e6f24f8975cd29'
                        key: {
                            document_key: '80276a90d6d14ef7b6f6825feff66068'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ef9652a86bcf4443a906f69d1e0cb262'
                        key: {
                            document_key: 'f66514014b8a45578492ebedaee2eed1'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f0e623a9eca44f37a740d09c7071630e'
                        key: {
                            id: 'c5a04f03973a4c50a6facb6135139d0e'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f11b1a840fb149ee824b5b7e068d8d37'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f12ef777c2964c5f902105b08f0b5384'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f141dafb075a4ae1b91a72eab2d39503'
                        key: {
                            document_key: 'afafda93012a40b5ba3ac212e19cbd29'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f1b95fdc30d945c7afb0aad63458539f'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'in_repair'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'f2b8a3f8b9b940e4ad48a7e5711ac129'
                        key: {
                            table: 'x_parc_info_materiel'
                            short_description: 'Parc - Matériel retiré en lecture seule'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                        key: {
                            name: 'x_parc_info_licence'
                            caption: 'Licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f3e657e692d24263856eb965c1e6428f'
                        key: {
                            document_key: '17aff0fa850544f1946e1de4061b68b1'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f4fe858f810e40bcb03cdefa8ccded56'
                        key: {
                            sys_ui_section: {
                                id: 'bb08c818664846d398c1689e30ff19df'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    caption: 'Attribution de licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f69dfdc3266f4807b65191e663cafbe5'
                        key: {
                            sys_security_acl: 'a8172f1d855e4e02bfd5316fd17df96c'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f6e189de48084470908b76078fa7a39a'
                        key: {
                            sys_security_acl: 'dd376d6533fd45cf8dc6c4d5ace2f00e'
                            sys_user_role: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8314339089b4d09a1587cfe3f654891'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'laptop'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f9c9bf97c23a48cead02497392f0bd37'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fc7a943dc35942dbad9d5a696ad47d2a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'serial_number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fd72b9b4dc8946adb4825e308587c975'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fda5dc41ab274abea13608c6e0a62f69'
                        key: {
                            document_key: '70a3f4e7d41249d09f2a38cb761911a5'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'fe7ea5b30a324af0b19cbb7ecee2cc2a'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                ]
            }
        }
    }
}
