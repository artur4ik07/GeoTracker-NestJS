/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 28.0, "minX": 0.0, "maxY": 1404.0, "series": [{"data": [[0.0, 28.0], [0.1, 58.0], [0.2, 70.0], [0.3, 82.0], [0.4, 90.0], [0.5, 108.0], [0.6, 115.0], [0.7, 125.0], [0.8, 134.0], [0.9, 140.0], [1.0, 145.0], [1.1, 152.0], [1.2, 159.0], [1.3, 167.0], [1.4, 176.0], [1.5, 182.0], [1.6, 190.0], [1.7, 199.0], [1.8, 207.0], [1.9, 212.0], [2.0, 218.0], [2.1, 223.0], [2.2, 229.0], [2.3, 235.0], [2.4, 241.0], [2.5, 254.0], [2.6, 258.0], [2.7, 260.0], [2.8, 265.0], [2.9, 267.0], [3.0, 269.0], [3.1, 271.0], [3.2, 274.0], [3.3, 277.0], [3.4, 280.0], [3.5, 288.0], [3.6, 295.0], [3.7, 303.0], [3.8, 307.0], [3.9, 309.0], [4.0, 312.0], [4.1, 314.0], [4.2, 317.0], [4.3, 318.0], [4.4, 320.0], [4.5, 320.0], [4.6, 321.0], [4.7, 323.0], [4.8, 324.0], [4.9, 325.0], [5.0, 326.0], [5.1, 327.0], [5.2, 328.0], [5.3, 328.0], [5.4, 329.0], [5.5, 329.0], [5.6, 330.0], [5.7, 330.0], [5.8, 331.0], [5.9, 331.0], [6.0, 332.0], [6.1, 332.0], [6.2, 333.0], [6.3, 333.0], [6.4, 333.0], [6.5, 334.0], [6.6, 334.0], [6.7, 335.0], [6.8, 335.0], [6.9, 335.0], [7.0, 335.0], [7.1, 336.0], [7.2, 336.0], [7.3, 336.0], [7.4, 337.0], [7.5, 337.0], [7.6, 337.0], [7.7, 338.0], [7.8, 338.0], [7.9, 338.0], [8.0, 339.0], [8.1, 339.0], [8.2, 340.0], [8.3, 340.0], [8.4, 340.0], [8.5, 341.0], [8.6, 341.0], [8.7, 341.0], [8.8, 342.0], [8.9, 342.0], [9.0, 342.0], [9.1, 343.0], [9.2, 343.0], [9.3, 343.0], [9.4, 343.0], [9.5, 344.0], [9.6, 344.0], [9.7, 344.0], [9.8, 344.0], [9.9, 345.0], [10.0, 345.0], [10.1, 345.0], [10.2, 345.0], [10.3, 345.0], [10.4, 346.0], [10.5, 346.0], [10.6, 346.0], [10.7, 346.0], [10.8, 347.0], [10.9, 347.0], [11.0, 347.0], [11.1, 347.0], [11.2, 348.0], [11.3, 348.0], [11.4, 348.0], [11.5, 348.0], [11.6, 349.0], [11.7, 349.0], [11.8, 349.0], [11.9, 349.0], [12.0, 349.0], [12.1, 349.0], [12.2, 350.0], [12.3, 350.0], [12.4, 350.0], [12.5, 350.0], [12.6, 350.0], [12.7, 350.0], [12.8, 351.0], [12.9, 351.0], [13.0, 351.0], [13.1, 351.0], [13.2, 351.0], [13.3, 352.0], [13.4, 352.0], [13.5, 352.0], [13.6, 352.0], [13.7, 352.0], [13.8, 353.0], [13.9, 353.0], [14.0, 353.0], [14.1, 353.0], [14.2, 353.0], [14.3, 353.0], [14.4, 354.0], [14.5, 354.0], [14.6, 354.0], [14.7, 354.0], [14.8, 354.0], [14.9, 354.0], [15.0, 355.0], [15.1, 355.0], [15.2, 355.0], [15.3, 355.0], [15.4, 355.0], [15.5, 356.0], [15.6, 356.0], [15.7, 356.0], [15.8, 356.0], [15.9, 357.0], [16.0, 357.0], [16.1, 357.0], [16.2, 357.0], [16.3, 358.0], [16.4, 358.0], [16.5, 358.0], [16.6, 358.0], [16.7, 359.0], [16.8, 359.0], [16.9, 359.0], [17.0, 359.0], [17.1, 360.0], [17.2, 360.0], [17.3, 360.0], [17.4, 360.0], [17.5, 360.0], [17.6, 361.0], [17.7, 361.0], [17.8, 361.0], [17.9, 361.0], [18.0, 362.0], [18.1, 362.0], [18.2, 362.0], [18.3, 362.0], [18.4, 362.0], [18.5, 363.0], [18.6, 363.0], [18.7, 363.0], [18.8, 363.0], [18.9, 363.0], [19.0, 363.0], [19.1, 364.0], [19.2, 364.0], [19.3, 364.0], [19.4, 364.0], [19.5, 364.0], [19.6, 365.0], [19.7, 365.0], [19.8, 365.0], [19.9, 365.0], [20.0, 365.0], [20.1, 365.0], [20.2, 366.0], [20.3, 366.0], [20.4, 366.0], [20.5, 366.0], [20.6, 366.0], [20.7, 366.0], [20.8, 367.0], [20.9, 367.0], [21.0, 367.0], [21.1, 367.0], [21.2, 367.0], [21.3, 367.0], [21.4, 367.0], [21.5, 368.0], [21.6, 368.0], [21.7, 368.0], [21.8, 368.0], [21.9, 368.0], [22.0, 369.0], [22.1, 369.0], [22.2, 369.0], [22.3, 369.0], [22.4, 369.0], [22.5, 369.0], [22.6, 369.0], [22.7, 370.0], [22.8, 370.0], [22.9, 370.0], [23.0, 370.0], [23.1, 370.0], [23.2, 371.0], [23.3, 371.0], [23.4, 371.0], [23.5, 371.0], [23.6, 371.0], [23.7, 371.0], [23.8, 372.0], [23.9, 372.0], [24.0, 372.0], [24.1, 372.0], [24.2, 372.0], [24.3, 372.0], [24.4, 372.0], [24.5, 373.0], [24.6, 373.0], [24.7, 373.0], [24.8, 373.0], [24.9, 373.0], [25.0, 373.0], [25.1, 374.0], [25.2, 374.0], [25.3, 374.0], [25.4, 374.0], [25.5, 374.0], [25.6, 374.0], [25.7, 374.0], [25.8, 375.0], [25.9, 375.0], [26.0, 375.0], [26.1, 375.0], [26.2, 375.0], [26.3, 375.0], [26.4, 375.0], [26.5, 375.0], [26.6, 376.0], [26.7, 376.0], [26.8, 376.0], [26.9, 376.0], [27.0, 376.0], [27.1, 376.0], [27.2, 376.0], [27.3, 376.0], [27.4, 377.0], [27.5, 377.0], [27.6, 377.0], [27.7, 377.0], [27.8, 377.0], [27.9, 377.0], [28.0, 377.0], [28.1, 377.0], [28.2, 378.0], [28.3, 378.0], [28.4, 378.0], [28.5, 378.0], [28.6, 378.0], [28.7, 378.0], [28.8, 378.0], [28.9, 378.0], [29.0, 378.0], [29.1, 379.0], [29.2, 379.0], [29.3, 379.0], [29.4, 379.0], [29.5, 379.0], [29.6, 379.0], [29.7, 379.0], [29.8, 379.0], [29.9, 380.0], [30.0, 380.0], [30.1, 380.0], [30.2, 380.0], [30.3, 380.0], [30.4, 380.0], [30.5, 380.0], [30.6, 381.0], [30.7, 381.0], [30.8, 381.0], [30.9, 381.0], [31.0, 381.0], [31.1, 381.0], [31.2, 381.0], [31.3, 382.0], [31.4, 382.0], [31.5, 382.0], [31.6, 382.0], [31.7, 382.0], [31.8, 382.0], [31.9, 382.0], [32.0, 383.0], [32.1, 383.0], [32.2, 383.0], [32.3, 383.0], [32.4, 383.0], [32.5, 383.0], [32.6, 383.0], [32.7, 384.0], [32.8, 384.0], [32.9, 384.0], [33.0, 384.0], [33.1, 384.0], [33.2, 384.0], [33.3, 384.0], [33.4, 385.0], [33.5, 385.0], [33.6, 385.0], [33.7, 385.0], [33.8, 385.0], [33.9, 385.0], [34.0, 385.0], [34.1, 386.0], [34.2, 386.0], [34.3, 386.0], [34.4, 386.0], [34.5, 386.0], [34.6, 386.0], [34.7, 387.0], [34.8, 387.0], [34.9, 387.0], [35.0, 387.0], [35.1, 387.0], [35.2, 387.0], [35.3, 387.0], [35.4, 388.0], [35.5, 388.0], [35.6, 388.0], [35.7, 388.0], [35.8, 388.0], [35.9, 388.0], [36.0, 388.0], [36.1, 388.0], [36.2, 389.0], [36.3, 389.0], [36.4, 389.0], [36.5, 389.0], [36.6, 389.0], [36.7, 389.0], [36.8, 390.0], [36.9, 390.0], [37.0, 390.0], [37.1, 390.0], [37.2, 390.0], [37.3, 390.0], [37.4, 391.0], [37.5, 391.0], [37.6, 391.0], [37.7, 391.0], [37.8, 391.0], [37.9, 391.0], [38.0, 392.0], [38.1, 392.0], [38.2, 392.0], [38.3, 392.0], [38.4, 393.0], [38.5, 393.0], [38.6, 393.0], [38.7, 393.0], [38.8, 393.0], [38.9, 394.0], [39.0, 394.0], [39.1, 394.0], [39.2, 394.0], [39.3, 395.0], [39.4, 395.0], [39.5, 395.0], [39.6, 395.0], [39.7, 395.0], [39.8, 396.0], [39.9, 396.0], [40.0, 396.0], [40.1, 396.0], [40.2, 397.0], [40.3, 397.0], [40.4, 397.0], [40.5, 397.0], [40.6, 398.0], [40.7, 398.0], [40.8, 398.0], [40.9, 398.0], [41.0, 399.0], [41.1, 399.0], [41.2, 399.0], [41.3, 400.0], [41.4, 400.0], [41.5, 400.0], [41.6, 400.0], [41.7, 400.0], [41.8, 401.0], [41.9, 401.0], [42.0, 401.0], [42.1, 402.0], [42.2, 402.0], [42.3, 402.0], [42.4, 402.0], [42.5, 403.0], [42.6, 403.0], [42.7, 403.0], [42.8, 403.0], [42.9, 404.0], [43.0, 404.0], [43.1, 404.0], [43.2, 404.0], [43.3, 405.0], [43.4, 405.0], [43.5, 405.0], [43.6, 406.0], [43.7, 406.0], [43.8, 406.0], [43.9, 407.0], [44.0, 407.0], [44.1, 408.0], [44.2, 408.0], [44.3, 408.0], [44.4, 409.0], [44.5, 409.0], [44.6, 409.0], [44.7, 410.0], [44.8, 410.0], [44.9, 411.0], [45.0, 411.0], [45.1, 411.0], [45.2, 411.0], [45.3, 412.0], [45.4, 412.0], [45.5, 412.0], [45.6, 413.0], [45.7, 413.0], [45.8, 413.0], [45.9, 414.0], [46.0, 414.0], [46.1, 414.0], [46.2, 415.0], [46.3, 415.0], [46.4, 415.0], [46.5, 416.0], [46.6, 416.0], [46.7, 417.0], [46.8, 417.0], [46.9, 417.0], [47.0, 418.0], [47.1, 418.0], [47.2, 418.0], [47.3, 418.0], [47.4, 419.0], [47.5, 419.0], [47.6, 420.0], [47.7, 420.0], [47.8, 421.0], [47.9, 421.0], [48.0, 421.0], [48.1, 421.0], [48.2, 422.0], [48.3, 422.0], [48.4, 423.0], [48.5, 424.0], [48.6, 424.0], [48.7, 425.0], [48.8, 425.0], [48.9, 425.0], [49.0, 425.0], [49.1, 426.0], [49.2, 426.0], [49.3, 426.0], [49.4, 427.0], [49.5, 427.0], [49.6, 427.0], [49.7, 428.0], [49.8, 428.0], [49.9, 428.0], [50.0, 429.0], [50.1, 429.0], [50.2, 430.0], [50.3, 430.0], [50.4, 431.0], [50.5, 431.0], [50.6, 431.0], [50.7, 432.0], [50.8, 432.0], [50.9, 433.0], [51.0, 433.0], [51.1, 433.0], [51.2, 434.0], [51.3, 434.0], [51.4, 434.0], [51.5, 435.0], [51.6, 435.0], [51.7, 436.0], [51.8, 437.0], [51.9, 437.0], [52.0, 437.0], [52.1, 438.0], [52.2, 438.0], [52.3, 439.0], [52.4, 439.0], [52.5, 440.0], [52.6, 441.0], [52.7, 441.0], [52.8, 442.0], [52.9, 442.0], [53.0, 443.0], [53.1, 444.0], [53.2, 444.0], [53.3, 445.0], [53.4, 445.0], [53.5, 446.0], [53.6, 446.0], [53.7, 447.0], [53.8, 447.0], [53.9, 448.0], [54.0, 449.0], [54.1, 449.0], [54.2, 450.0], [54.3, 450.0], [54.4, 451.0], [54.5, 451.0], [54.6, 451.0], [54.7, 452.0], [54.8, 452.0], [54.9, 453.0], [55.0, 454.0], [55.1, 454.0], [55.2, 455.0], [55.3, 455.0], [55.4, 456.0], [55.5, 457.0], [55.6, 458.0], [55.7, 458.0], [55.8, 459.0], [55.9, 460.0], [56.0, 460.0], [56.1, 461.0], [56.2, 461.0], [56.3, 462.0], [56.4, 463.0], [56.5, 463.0], [56.6, 464.0], [56.7, 465.0], [56.8, 465.0], [56.9, 466.0], [57.0, 467.0], [57.1, 468.0], [57.2, 468.0], [57.3, 469.0], [57.4, 470.0], [57.5, 471.0], [57.6, 471.0], [57.7, 472.0], [57.8, 473.0], [57.9, 473.0], [58.0, 474.0], [58.1, 475.0], [58.2, 476.0], [58.3, 476.0], [58.4, 477.0], [58.5, 477.0], [58.6, 478.0], [58.7, 479.0], [58.8, 479.0], [58.9, 480.0], [59.0, 481.0], [59.1, 481.0], [59.2, 482.0], [59.3, 482.0], [59.4, 483.0], [59.5, 483.0], [59.6, 484.0], [59.7, 484.0], [59.8, 485.0], [59.9, 485.0], [60.0, 486.0], [60.1, 486.0], [60.2, 487.0], [60.3, 487.0], [60.4, 488.0], [60.5, 488.0], [60.6, 489.0], [60.7, 490.0], [60.8, 491.0], [60.9, 491.0], [61.0, 492.0], [61.1, 492.0], [61.2, 493.0], [61.3, 493.0], [61.4, 494.0], [61.5, 495.0], [61.6, 495.0], [61.7, 496.0], [61.8, 497.0], [61.9, 497.0], [62.0, 498.0], [62.1, 498.0], [62.2, 499.0], [62.3, 499.0], [62.4, 500.0], [62.5, 500.0], [62.6, 501.0], [62.7, 501.0], [62.8, 502.0], [62.9, 502.0], [63.0, 502.0], [63.1, 503.0], [63.2, 503.0], [63.3, 504.0], [63.4, 504.0], [63.5, 505.0], [63.6, 505.0], [63.7, 505.0], [63.8, 506.0], [63.9, 506.0], [64.0, 506.0], [64.1, 507.0], [64.2, 507.0], [64.3, 507.0], [64.4, 508.0], [64.5, 509.0], [64.6, 509.0], [64.7, 509.0], [64.8, 510.0], [64.9, 510.0], [65.0, 511.0], [65.1, 511.0], [65.2, 512.0], [65.3, 512.0], [65.4, 513.0], [65.5, 513.0], [65.6, 514.0], [65.7, 514.0], [65.8, 515.0], [65.9, 515.0], [66.0, 515.0], [66.1, 516.0], [66.2, 516.0], [66.3, 517.0], [66.4, 517.0], [66.5, 518.0], [66.6, 518.0], [66.7, 518.0], [66.8, 519.0], [66.9, 519.0], [67.0, 520.0], [67.1, 520.0], [67.2, 520.0], [67.3, 521.0], [67.4, 522.0], [67.5, 522.0], [67.6, 523.0], [67.7, 523.0], [67.8, 523.0], [67.9, 524.0], [68.0, 525.0], [68.1, 525.0], [68.2, 525.0], [68.3, 526.0], [68.4, 526.0], [68.5, 527.0], [68.6, 528.0], [68.7, 528.0], [68.8, 528.0], [68.9, 529.0], [69.0, 529.0], [69.1, 530.0], [69.2, 530.0], [69.3, 531.0], [69.4, 531.0], [69.5, 532.0], [69.6, 532.0], [69.7, 533.0], [69.8, 533.0], [69.9, 534.0], [70.0, 535.0], [70.1, 535.0], [70.2, 535.0], [70.3, 536.0], [70.4, 536.0], [70.5, 537.0], [70.6, 537.0], [70.7, 538.0], [70.8, 538.0], [70.9, 539.0], [71.0, 539.0], [71.1, 540.0], [71.2, 540.0], [71.3, 541.0], [71.4, 542.0], [71.5, 543.0], [71.6, 543.0], [71.7, 544.0], [71.8, 544.0], [71.9, 545.0], [72.0, 545.0], [72.1, 546.0], [72.2, 546.0], [72.3, 546.0], [72.4, 547.0], [72.5, 547.0], [72.6, 548.0], [72.7, 548.0], [72.8, 549.0], [72.9, 550.0], [73.0, 550.0], [73.1, 550.0], [73.2, 551.0], [73.3, 551.0], [73.4, 552.0], [73.5, 552.0], [73.6, 552.0], [73.7, 553.0], [73.8, 553.0], [73.9, 554.0], [74.0, 554.0], [74.1, 554.0], [74.2, 555.0], [74.3, 555.0], [74.4, 556.0], [74.5, 556.0], [74.6, 556.0], [74.7, 557.0], [74.8, 557.0], [74.9, 557.0], [75.0, 558.0], [75.1, 558.0], [75.2, 559.0], [75.3, 559.0], [75.4, 560.0], [75.5, 560.0], [75.6, 560.0], [75.7, 560.0], [75.8, 561.0], [75.9, 561.0], [76.0, 561.0], [76.1, 562.0], [76.2, 562.0], [76.3, 562.0], [76.4, 563.0], [76.5, 563.0], [76.6, 564.0], [76.7, 564.0], [76.8, 565.0], [76.9, 565.0], [77.0, 565.0], [77.1, 566.0], [77.2, 566.0], [77.3, 567.0], [77.4, 567.0], [77.5, 567.0], [77.6, 568.0], [77.7, 568.0], [77.8, 569.0], [77.9, 569.0], [78.0, 569.0], [78.1, 570.0], [78.2, 570.0], [78.3, 571.0], [78.4, 571.0], [78.5, 572.0], [78.6, 572.0], [78.7, 572.0], [78.8, 573.0], [78.9, 574.0], [79.0, 575.0], [79.1, 575.0], [79.2, 576.0], [79.3, 576.0], [79.4, 577.0], [79.5, 578.0], [79.6, 578.0], [79.7, 579.0], [79.8, 579.0], [79.9, 580.0], [80.0, 581.0], [80.1, 582.0], [80.2, 582.0], [80.3, 583.0], [80.4, 583.0], [80.5, 584.0], [80.6, 585.0], [80.7, 586.0], [80.8, 586.0], [80.9, 586.0], [81.0, 587.0], [81.1, 587.0], [81.2, 588.0], [81.3, 589.0], [81.4, 590.0], [81.5, 590.0], [81.6, 591.0], [81.7, 592.0], [81.8, 592.0], [81.9, 593.0], [82.0, 593.0], [82.1, 594.0], [82.2, 595.0], [82.3, 595.0], [82.4, 596.0], [82.5, 597.0], [82.6, 597.0], [82.7, 598.0], [82.8, 599.0], [82.9, 600.0], [83.0, 600.0], [83.1, 601.0], [83.2, 602.0], [83.3, 603.0], [83.4, 603.0], [83.5, 604.0], [83.6, 604.0], [83.7, 605.0], [83.8, 605.0], [83.9, 606.0], [84.0, 607.0], [84.1, 608.0], [84.2, 609.0], [84.3, 609.0], [84.4, 610.0], [84.5, 611.0], [84.6, 612.0], [84.7, 613.0], [84.8, 614.0], [84.9, 615.0], [85.0, 616.0], [85.1, 616.0], [85.2, 618.0], [85.3, 619.0], [85.4, 620.0], [85.5, 621.0], [85.6, 623.0], [85.7, 624.0], [85.8, 625.0], [85.9, 626.0], [86.0, 627.0], [86.1, 628.0], [86.2, 630.0], [86.3, 631.0], [86.4, 632.0], [86.5, 633.0], [86.6, 634.0], [86.7, 635.0], [86.8, 636.0], [86.9, 637.0], [87.0, 638.0], [87.1, 639.0], [87.2, 640.0], [87.3, 641.0], [87.4, 641.0], [87.5, 642.0], [87.6, 643.0], [87.7, 644.0], [87.8, 645.0], [87.9, 646.0], [88.0, 647.0], [88.1, 648.0], [88.2, 649.0], [88.3, 651.0], [88.4, 652.0], [88.5, 652.0], [88.6, 654.0], [88.7, 654.0], [88.8, 656.0], [88.9, 657.0], [89.0, 658.0], [89.1, 659.0], [89.2, 660.0], [89.3, 661.0], [89.4, 662.0], [89.5, 663.0], [89.6, 665.0], [89.7, 666.0], [89.8, 667.0], [89.9, 669.0], [90.0, 670.0], [90.1, 672.0], [90.2, 673.0], [90.3, 674.0], [90.4, 675.0], [90.5, 676.0], [90.6, 678.0], [90.7, 680.0], [90.8, 682.0], [90.9, 684.0], [91.0, 686.0], [91.1, 688.0], [91.2, 690.0], [91.3, 692.0], [91.4, 695.0], [91.5, 697.0], [91.6, 699.0], [91.7, 701.0], [91.8, 703.0], [91.9, 705.0], [92.0, 707.0], [92.1, 708.0], [92.2, 710.0], [92.3, 711.0], [92.4, 713.0], [92.5, 715.0], [92.6, 718.0], [92.7, 719.0], [92.8, 721.0], [92.9, 723.0], [93.0, 725.0], [93.1, 728.0], [93.2, 730.0], [93.3, 733.0], [93.4, 735.0], [93.5, 738.0], [93.6, 741.0], [93.7, 743.0], [93.8, 746.0], [93.9, 749.0], [94.0, 751.0], [94.1, 754.0], [94.2, 755.0], [94.3, 756.0], [94.4, 759.0], [94.5, 762.0], [94.6, 763.0], [94.7, 766.0], [94.8, 768.0], [94.9, 772.0], [95.0, 776.0], [95.1, 778.0], [95.2, 781.0], [95.3, 785.0], [95.4, 788.0], [95.5, 790.0], [95.6, 793.0], [95.7, 797.0], [95.8, 799.0], [95.9, 800.0], [96.0, 801.0], [96.1, 804.0], [96.2, 806.0], [96.3, 809.0], [96.4, 813.0], [96.5, 816.0], [96.6, 820.0], [96.7, 825.0], [96.8, 827.0], [96.9, 830.0], [97.0, 833.0], [97.1, 835.0], [97.2, 837.0], [97.3, 839.0], [97.4, 840.0], [97.5, 842.0], [97.6, 845.0], [97.7, 847.0], [97.8, 850.0], [97.9, 856.0], [98.0, 863.0], [98.1, 868.0], [98.2, 874.0], [98.3, 879.0], [98.4, 884.0], [98.5, 888.0], [98.6, 893.0], [98.7, 896.0], [98.8, 899.0], [98.9, 901.0], [99.0, 904.0], [99.1, 906.0], [99.2, 907.0], [99.3, 913.0], [99.4, 920.0], [99.5, 927.0], [99.6, 964.0], [99.7, 1003.0], [99.8, 1030.0], [99.9, 1073.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 4564.0, "series": [{"data": [[0.0, 55.0], [600.0, 1065.0], [700.0, 511.0], [200.0, 233.0], [800.0, 363.0], [900.0, 104.0], [1000.0, 27.0], [1100.0, 9.0], [300.0, 4564.0], [1400.0, 1.0], [100.0, 156.0], [400.0, 2564.0], [500.0, 2491.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1400.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 4544.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7599.0, "series": [{"data": [[0.0, 7599.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4544.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 45.7439587292968, "minX": 1.7968422E12, "maxY": 50.0, "series": [{"data": [[1.79684232E12, 49.442876649977215], [1.7968422E12, 45.7439587292968], [1.79684226E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684232E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 88.54545454545455, "minX": 1.0, "maxY": 652.0, "series": [{"data": [[2.0, 641.0], [3.0, 644.0], [4.0, 647.0], [5.0, 652.0], [7.0, 589.6666666666666], [8.0, 313.33333333333337], [9.0, 288.5263157894737], [10.0, 88.54545454545455], [11.0, 164.70000000000002], [12.0, 160.28571428571428], [13.0, 271.22222222222223], [14.0, 349.5], [15.0, 416.4], [16.0, 338.0], [17.0, 297.9090909090909], [18.0, 298.0588235294118], [19.0, 144.17241379310343], [20.0, 229.42857142857144], [21.0, 279.20000000000005], [22.0, 164.23333333333338], [23.0, 179.39999999999995], [24.0, 228.15999999999997], [25.0, 190.79999999999995], [26.0, 227.6315789473684], [27.0, 361.4545454545455], [28.0, 359.83333333333337], [29.0, 358.5], [30.0, 359.08], [31.0, 245.00000000000003], [32.0, 277.5652173913044], [33.0, 371.00000000000006], [34.0, 398.0], [35.0, 363.31999999999994], [36.0, 307.53846153846166], [37.0, 290.8148148148148], [38.0, 283.51724137931035], [39.0, 298.86956521739125], [40.0, 350.22222222222223], [41.0, 450.23529411764713], [42.0, 449.65384615384613], [43.0, 341.1538461538462], [44.0, 379.09090909090907], [45.0, 394.0833333333333], [46.0, 395.61904761904765], [47.0, 472.3636363636363], [48.0, 528.75], [49.0, 496.13333333333327], [50.0, 486.54876646918393], [1.0, 635.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.60833401959978, 474.22737379560147]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 6407.916666666667, "minX": 1.7968422E12, "maxY": 854763.5166666667, "series": [{"data": [[1.79684232E12, 299846.36666666664], [1.7968422E12, 502650.68333333335], [1.79684226E12, 854763.5166666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684232E12, 6407.916666666667], [1.7968422E12, 10742.083333333334], [1.79684226E12, 18267.083333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684232E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 441.5063806679341, "minX": 1.7968422E12, "maxY": 512.4633591260801, "series": [{"data": [[1.79684232E12, 512.4633591260801], [1.7968422E12, 441.5063806679341], [1.79684226E12, 480.05636276545005]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684232E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 441.47271246266615, "minX": 1.7968422E12, "maxY": 512.4501593081475, "series": [{"data": [[1.79684232E12, 512.4501593081475], [1.7968422E12, 441.47271246266615], [1.79684226E12, 480.0432699984027]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684232E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.7968422E12, "maxY": 3.3828400760249915, "series": [{"data": [[1.79684232E12, 0.0], [1.7968422E12, 3.3828400760249915], [1.79684226E12, 1.9693437649688583]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684232E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 28.0, "minX": 1.7968422E12, "maxY": 1404.0, "series": [{"data": [[1.79684232E12, 1034.0], [1.7968422E12, 1404.0], [1.79684226E12, 926.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684232E12, 761.0], [1.7968422E12, 644.0], [1.79684226E12, 654.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684232E12, 926.02], [1.7968422E12, 942.6399999999994], [1.79684226E12, 888.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684232E12, 840.0], [1.7968422E12, 761.0], [1.79684226E12, 731.7999999999993]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684232E12, 316.0], [1.7968422E12, 28.0], [1.79684226E12, 299.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684232E12, 462.0], [1.7968422E12, 402.0], [1.79684226E12, 435.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684232E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 72.0, "minX": 42.0, "maxY": 876.0, "series": [{"data": [[42.0, 72.0], [45.0, 876.0], [49.0, 605.0], [53.0, 874.0], [54.0, 141.0], [55.0, 857.0], [57.0, 690.0], [58.0, 798.0], [61.0, 799.0], [62.0, 748.5], [66.0, 737.5], [64.0, 764.0], [71.0, 632.0], [68.0, 760.5], [73.0, 473.0], [77.0, 194.0], [83.0, 833.0], [85.0, 503.0], [84.0, 646.0], [86.0, 534.0], [89.0, 553.0], [90.0, 609.0], [88.0, 659.0], [94.0, 348.5], [92.0, 551.0], [95.0, 513.0], [98.0, 434.5], [97.0, 444.0], [99.0, 488.5], [96.0, 425.0], [101.0, 400.0], [102.0, 404.0], [103.0, 482.5], [100.0, 479.5], [104.0, 433.0], [105.0, 445.0], [106.0, 499.0], [107.0, 413.0], [108.0, 420.5], [111.0, 356.0], [109.0, 393.0], [110.0, 450.5], [114.0, 415.0], [115.0, 389.5], [113.0, 382.0], [112.0, 422.0], [119.0, 350.0], [118.0, 518.5], [117.0, 402.0], [116.0, 429.5], [123.0, 349.0], [121.0, 377.0], [126.0, 386.0], [125.0, 399.0], [127.0, 389.0], [134.0, 378.5], [128.0, 370.5], [129.0, 396.0], [137.0, 385.0], [144.0, 346.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 144.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 72.0, "minX": 42.0, "maxY": 876.0, "series": [{"data": [[42.0, 72.0], [45.0, 876.0], [49.0, 605.0], [53.0, 874.0], [54.0, 141.0], [55.0, 857.0], [57.0, 690.0], [58.0, 798.0], [61.0, 799.0], [62.0, 748.5], [66.0, 737.5], [64.0, 764.0], [71.0, 632.0], [68.0, 760.5], [73.0, 473.0], [77.0, 194.0], [83.0, 833.0], [85.0, 503.0], [84.0, 646.0], [86.0, 534.0], [89.0, 552.5], [90.0, 609.0], [88.0, 659.0], [94.0, 348.5], [92.0, 551.0], [95.0, 513.0], [98.0, 434.5], [97.0, 444.0], [99.0, 488.5], [96.0, 425.0], [101.0, 400.0], [102.0, 404.0], [103.0, 482.5], [100.0, 479.5], [104.0, 433.0], [105.0, 445.0], [106.0, 499.0], [107.0, 413.0], [108.0, 420.5], [111.0, 356.0], [109.0, 393.0], [110.0, 450.5], [114.0, 415.0], [115.0, 389.5], [113.0, 382.0], [112.0, 422.0], [119.0, 350.0], [118.0, 518.5], [117.0, 402.0], [116.0, 429.5], [123.0, 349.0], [121.0, 377.0], [126.0, 386.0], [125.0, 399.0], [127.0, 389.0], [134.0, 378.5], [128.0, 370.5], [129.0, 396.0], [137.0, 385.0], [144.0, 346.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 144.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 35.8, "minX": 1.7968422E12, "maxY": 104.36666666666666, "series": [{"data": [[1.79684232E12, 35.8], [1.7968422E12, 62.21666666666667], [1.79684226E12, 104.36666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684232E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 36.61666666666667, "minX": 1.7968422E12, "maxY": 104.38333333333334, "series": [{"data": [[1.79684232E12, 36.61666666666667], [1.7968422E12, 61.38333333333333], [1.79684226E12, 104.38333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684232E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 36.61666666666667, "minX": 1.7968422E12, "maxY": 104.38333333333334, "series": [{"data": [[1.79684232E12, 36.61666666666667], [1.7968422E12, 61.38333333333333], [1.79684226E12, 104.38333333333334]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684232E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 36.61666666666667, "minX": 1.7968422E12, "maxY": 104.38333333333334, "series": [{"data": [[1.79684232E12, 36.61666666666667], [1.7968422E12, 61.38333333333333], [1.79684226E12, 104.38333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684232E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

